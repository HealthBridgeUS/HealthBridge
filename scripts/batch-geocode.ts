import { db } from "../server/db";
import { clinics } from "../shared/schema";
import { eq, sql } from "drizzle-orm";

const DELAY_MS = 1100;
const cityCache: Record<string, { lat: number; lng: number }> = {};

async function geocodeCity(city: string, state: string): Promise<{ lat: number; lng: number } | null> {
  const key = `${city},${state}`;
  if (cityCache[key]) return cityCache[key];

  try {
    const encoded = encodeURIComponent(`${city}, ${state}, USA`);
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encoded}&limit=1&countrycodes=us`,
      { headers: { "User-Agent": "HealthBridge/1.0 (healthbridgeus.com)" } }
    );
    const data = await response.json();
    if (data && data.length > 0) {
      const coords = { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
      cityCache[key] = coords;
      return coords;
    }
    return null;
  } catch {
    return null;
  }
}

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  console.log("Batch geocoding — city-level with caching\n");

  const toGeocode = await db
    .select()
    .from(clinics)
    .where(sql`(${clinics.location}->>'lat')::float = 0 OR (${clinics.location}->>'lng')::float = 0`);

  console.log(`${toGeocode.length} clinics need coordinates`);

  const uniqueCities = new Set(toGeocode.map(c => `${c.city}|${c.state}`));
  console.log(`${uniqueCities.size} unique cities to look up\n`);

  let lookupCount = 0;
  for (const key of uniqueCities) {
    const [city, state] = key.split("|");
    if (!city || !state) continue;
    lookupCount++;
    console.log(`[${lookupCount}/${uniqueCities.size}] Looking up ${city}, ${state}...`);
    const coords = await geocodeCity(city, state);
    if (coords) {
      console.log(`  ✓ ${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`);
    } else {
      console.log(`  ✗ Not found`);
    }
    await sleep(DELAY_MS);
  }

  console.log(`\nCached ${Object.keys(cityCache).length} cities. Updating clinics...\n`);

  let updated = 0;
  let failed = 0;

  for (const clinic of toGeocode) {
    const coords = await geocodeCity(clinic.city, clinic.state);
    if (coords) {
      await db.update(clinics).set({
        location: { ...clinic.location, lat: coords.lat, lng: coords.lng },
      }).where(eq(clinics.id, clinic.id));
      updated++;
    } else {
      failed++;
    }
  }

  console.log("=== Done ===");
  console.log(`Updated: ${updated}`);
  console.log(`Failed: ${failed}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });
