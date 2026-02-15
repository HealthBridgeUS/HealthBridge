import { db } from "../server/db";
import { clinics } from "../shared/schema";
import { eq, sql } from "drizzle-orm";

const API_KEY = process.env.GOOGLE_MAPS_API_KEY;
if (!API_KEY) {
  console.error("GOOGLE_MAPS_API_KEY not set");
  process.exit(1);
}

const CONCURRENCY = 10;
const DELAY_MS = 50;

async function geocodeAddress(address: string): Promise<{ lat: number; lng: number } | null> {
  try {
    const encoded = encodeURIComponent(address);
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encoded}&key=${API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.status === "OK" && data.results && data.results.length > 0) {
      const loc = data.results[0].geometry.location;
      return { lat: loc.lat, lng: loc.lng };
    } else if (data.status === "OVER_QUERY_LIMIT") {
      console.error("  Rate limited! Waiting 5 seconds...");
      await sleep(5000);
      return geocodeAddress(address);
    } else if (data.status === "REQUEST_DENIED") {
      console.error(`  REQUEST_DENIED: ${data.error_message}`);
      return null;
    } else {
      return null;
    }
  } catch (err) {
    console.error(`  Error: ${err}`);
    return null;
  }
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  console.log("=== Google Maps Geocoding ===\n");

  const toGeocode = await db
    .select()
    .from(clinics)
    .where(sql`(${clinics.location}->>'lat')::float = 0 OR (${clinics.location}->>'lng')::float = 0`);

  console.log(`${toGeocode.length} clinics need geocoding\n`);

  let success = 0;
  let failed = 0;
  let total = toGeocode.length;

  for (let i = 0; i < toGeocode.length; i += CONCURRENCY) {
    const batch = toGeocode.slice(i, i + CONCURRENCY);

    const results = await Promise.all(
      batch.map(async (clinic) => {
        const address = clinic.location?.address || `${clinic.name}, ${clinic.city}, ${clinic.state}`;
        const coords = await geocodeAddress(address);
        return { clinic, coords, address };
      })
    );

    for (const { clinic, coords, address } of results) {
      if (coords) {
        await db.update(clinics).set({
          location: { ...clinic.location, lat: coords.lat, lng: coords.lng },
        }).where(eq(clinics.id, clinic.id));
        success++;
      } else {
        failed++;
        console.log(`✗ ${clinic.name} (${address})`);
      }
    }

    const processed = Math.min(i + CONCURRENCY, total);
    if (processed % 100 < CONCURRENCY || processed === total) {
      console.log(`Progress: ${processed}/${total} processed (${success} success, ${failed} failed)`);
    }

    await sleep(DELAY_MS);
  }

  console.log("\n=== Complete ===");
  console.log(`Success: ${success}`);
  console.log(`Failed: ${failed}`);
  console.log(`Total: ${total}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });
