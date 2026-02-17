import { db } from "../server/db";
import { clinics } from "../shared/schema";
import { eq, sql } from "drizzle-orm";

const BATCH_SIZE = 50;
const DELAY_MS = 1100; // Nominatim rate limit: 1 request per second

async function geocodeAddress(address: string): Promise<{ lat: number; lng: number } | null> {
  try {
    const encoded = encodeURIComponent(address);
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encoded}&limit=1`,
      {
        headers: {
          "User-Agent": "HealthBridge/1.0 (healthbridgeus.com)",
        },
      }
    );

    if (!response.ok) {
      console.error(`Geocoding failed for: ${address}`);
      return null;
    }

    const data = await response.json();
    if (data && data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
      };
    }
    return null;
  } catch (error) {
    console.error(`Error geocoding ${address}:`, error);
    return null;
  }
}

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  console.log("Starting geocoding process...");

  // Get all clinics with 0,0 coordinates
  const clinicsToGeocode = await db
    .select()
    .from(clinics)
    .where(
      sql`(${clinics.location}->>'lat')::float = 0 OR (${clinics.location}->>'lng')::float = 0`
    );

  console.log(`Found ${clinicsToGeocode.length} clinics to geocode`);

  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < clinicsToGeocode.length; i++) {
    const clinic = clinicsToGeocode[i];
    const address = clinic.location.address;

    if (!address || address.trim() === "") {
      console.log(`Skipping clinic ${clinic.id}: no address`);
      failCount++;
      continue;
    }

    // Add city and state for better geocoding
    const fullAddress = `${address}, ${clinic.city}, ${clinic.state}, USA`;
    
    console.log(`[${i + 1}/${clinicsToGeocode.length}] Geocoding: ${clinic.name}`);
    
    const coords = await geocodeAddress(fullAddress);

    if (coords && coords.lat !== 0 && coords.lng !== 0) {
      // Update the clinic with new coordinates
      await db
        .update(clinics)
        .set({
          location: {
            ...clinic.location,
            lat: coords.lat,
            lng: coords.lng,
          },
        })
        .where(eq(clinics.id, clinic.id));

      console.log(`  ✓ Updated: ${coords.lat}, ${coords.lng}`);
      successCount++;
    } else {
      console.log(`  ✗ Failed to geocode`);
      failCount++;
    }

    // Rate limiting
    await sleep(DELAY_MS);

    // Progress update every 100 clinics
    if ((i + 1) % 100 === 0) {
      console.log(`\nProgress: ${i + 1}/${clinicsToGeocode.length} (${successCount} success, ${failCount} failed)\n`);
    }
  }

  console.log("\n=== Geocoding Complete ===");
  console.log(`Total processed: ${clinicsToGeocode.length}`);
  console.log(`Successful: ${successCount}`);
  console.log(`Failed: ${failCount}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });
