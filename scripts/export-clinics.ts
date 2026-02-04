import { db } from "../server/db";
import { clinics } from "../shared/schema";
import { sql } from "drizzle-orm";
import fs from "fs";

async function main() {
  console.log("Exporting clinics with valid coordinates...");
  
  const allClinics = await db
    .select()
    .from(clinics)
    .where(
      sql`(${clinics.location}->>'lat')::float != 0 AND (${clinics.location}->>'lng')::float != 0`
    );
  
  console.log(`Found ${allClinics.length} clinics with valid coordinates`);
  
  // Convert to Swift-compatible format
  const swiftClinics = allClinics.map(c => ({
    id: c.id,
    name: c.name,
    type: c.type,
    services: c.services,
    location: c.location,
    contact: c.contact,
    specialties: c.specialties,
    acceptedInsurance: c.acceptedInsurance,
    verificationStatus: c.verificationStatus,
    lastVerifiedAt: c.lastVerifiedAt,
    lastVerifiedBy: c.lastVerifiedBy,
    isLocked: c.isLocked,
    lockedReason: c.lockedReason,
    lockedBy: c.lockedBy,
    lockedAt: c.lockedAt,
    state: c.state,
    city: c.city,
    phone: c.phone,
    website: c.website,
    rating: c.rating,
    reviewCount: c.reviewCount,
    hours: c.hours,
    languages: c.languages,
    additionalInfo: c.additionalInfo,
    priceRange: c.priceRange
  }));
  
  const jsonOutput = JSON.stringify(swiftClinics, null, 2);
  fs.writeFileSync("HealthBridge/HealthBridge/Resources/clinics.json", jsonOutput);
  console.log("Exported to HealthBridge/HealthBridge/Resources/clinics.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Error:", error);
    process.exit(1);
  });
