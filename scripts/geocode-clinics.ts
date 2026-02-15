import { db } from "../server/db";
import { clinics } from "../shared/schema";
import { eq, sql } from "drizzle-orm";

const DELAY_MS = 1100; // Nominatim rate limit: 1 request per second

async function geocodeAddress(address: string): Promise<{ lat: number; lng: number } | null> {
  try {
    const encoded = encodeURIComponent(address);
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encoded}&limit=1&countrycodes=us`,
      {
        headers: {
          "User-Agent": "HealthBridge/1.0 (healthbridgeus.com)",
        },
      }
    );

    if (!response.ok) {
      console.error(`  HTTP error ${response.status}`);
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
    console.error(`  Error: ${error}`);
    return null;
  }
}

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  console.log("Starting geocoding process...");

  const clinicsToGeocode = await db
    .select()
    .from(clinics)
    .where(
      sql`(${clinics.location}->>'lat')::float = 0 OR (${clinics.location}->>'lng')::float = 0`
    );

  console.log(`Found ${clinicsToGeocode.length} clinics to geocode\n`);

  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < clinicsToGeocode.length; i++) {
    const clinic = clinicsToGeocode[i];
    const address = clinic.location.address;

    if (!address || address.trim() === "") {
      console.log(`[${i + 1}/${clinicsToGeocode.length}] Skipping ${clinic.name}: no address`);
      failCount++;
      continue;
    }

    console.log(`[${i + 1}/${clinicsToGeocode.length}] ${clinic.name}`);

    // Try 1: Full address as-is
    let coords = await geocodeAddress(address);
    await sleep(DELAY_MS);

    // Try 2: City + State fallback
    if (!coords && clinic.city && clinic.state) {
      console.log(`  Retrying with city: ${clinic.city}, ${clinic.state}`);
      coords = await geocodeAddress(`${clinic.city}, ${clinic.state}, USA`);
      await sleep(DELAY_MS);
    }

    if (coords && coords.lat !== 0 && coords.lng !== 0) {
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

      console.log(`  ✓ ${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`);
      successCount++;
    } else {
      console.log(`  ✗ Failed`);
      failCount++;
    }

    if ((i + 1) % 100 === 0) {
      console.log(`\n--- Progress: ${i + 1}/${clinicsToGeocode.length} (${successCount} success, ${failCount} failed) ---\n`);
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
