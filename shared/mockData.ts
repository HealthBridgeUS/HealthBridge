import type { Clinic, EligibilityProgram } from './schema';

// Real NYC Healthcare Facilities Data
export const mockClinics: Clinic[] = [
  {
    id: 1,
    name: "NYC Health + Hospitals/Bellevue",
    type: "Public Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Specialty Care", fee: 30 },
      { service: "Mental Health", fee: 20 }
    ],
    location: {
      lat: 40.7392,
      lng: -73.9765,
      address: "462 First Avenue, New York, NY 10016"
    },
    contact: "(212) 562-4141",
    specialties: ["Emergency Medicine", "Internal Medicine", "Psychiatry", "Surgery"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "UnitedHealthcare"]
  },
  {
    id: 2,
    name: "Callen-Lorde Community Health Center",
    type: "LGBTQ+ Healthcare Center",
    services: [
      { service: "Primary Care", fee: 15 },
      { service: "Mental Health", fee: 20 },
      { service: "Sexual Health", fee: 25 },
      { service: "Hormone Therapy", fee: 30 }
    ],
    location: {
      lat: 40.7419,
      lng: -73.9958,
      address: "356 West 18th Street, New York, NY 10011"
    },
    contact: "(212) 271-7200",
    specialties: ["LGBTQ+ Healthcare", "Sexual Health", "Mental Health", "Primary Care"],
    acceptedInsurance: ["Medicaid", "Medicare", "MetroPlus", "HealthFirst"]
  },
  {
    id: 3,
    name: "Ryan Health - NENA",
    type: "Community Health Center",
    services: [
      { service: "Primary Care", fee: 15 },
      { service: "Pediatric Care", fee: 15 },
      { service: "Women's Health", fee: 20 },
      { service: "Mental Health", fee: 25 }
    ],
    location: {
      lat: 40.7151,
      lng: -73.9839,
      address: "279 East 3rd Street, New York, NY 10009"
    },
    contact: "(212) 477-8500",
    specialties: ["Family Medicine", "Pediatrics", "Women's Health", "Mental Health"],
    acceptedInsurance: ["Medicare", "Medicaid", "Fidelis", "MetroPlus", "HealthFirst"]
  },
  {
    id: 4,
    name: "Community Healthcare Network - Helen B. Atkinson",
    type: "Community Health Center",
    services: [
      { service: "Primary Care", fee: 15 },
      { service: "HIV Care", fee: 0 },
      { service: "Women's Health", fee: 20 },
      { service: "Mental Health", fee: 25 }
    ],
    location: {
      lat: 40.8144,
      lng: -73.9361,
      address: "81 West 115th Street, New York, NY 10026"
    },
    contact: "(212) 426-0088",
    specialties: ["Primary Care", "HIV/AIDS Care", "Women's Health", "Mental Health"],
    acceptedInsurance: ["Medicaid", "Medicare", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 5,
    name: "Charles B. Wang Community Health Center",
    type: "Community Health Center",
    services: [
      { service: "Primary Care", fee: 15 },
      { service: "Pediatrics", fee: 15 },
      { service: "Mental Health", fee: 20 },
      { service: "Dental Care", fee: 25 }
    ],
    location: {
      lat: 40.7157,
      lng: -73.9965,
      address: "125 Walker Street, New York, NY 10013"
    },
    contact: "(212) 226-3888",
    specialties: ["Internal Medicine", "Pediatrics", "Mental Health", "Dental Care"],
    acceptedInsurance: ["Medicaid", "Medicare", "Fidelis", "HealthFirst"]
  },
  {
    id: 6,
    name: "Institute for Family Health - Sidney Hillman",
    type: "Family Health Center",
    services: [
      { service: "Primary Care", fee: 15 },
      { service: "Pediatrics", fee: 15 },
      { service: "Women's Health", fee: 20 },
      { service: "Mental Health", fee: 25 }
    ],
    location: {
      lat: 40.7135,
      lng: -73.9859,
      address: "16 East 16th Street, New York, NY 10003"
    },
    contact: "(212) 206-5200",
    specialties: ["Family Medicine", "Pediatrics", "Women's Health", "Mental Health"],
    acceptedInsurance: ["Medicare", "Medicaid", "Fidelis", "HealthFirst", "MetroPlus"]
  },
  {
    id: 7,
    name: "BronxCare Health System",
    type: "Hospital Center",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Dental Care", fee: 25 },
      { service: "Mental Health", fee: 20 }
    ],
    location: {
      lat: 40.8456,
      lng: -73.9075,
      address: "1650 Grand Concourse, Bronx, NY 10457"
    },
    contact: "(718) 590-1800",
    specialties: ["Emergency Medicine", "Family Medicine", "Dental Care", "Psychiatry"],
    acceptedInsurance: ["Medicare", "Medicaid", "Fidelis", "HealthFirst", "MetroPlus"]
  },
  {
    id: 8,
    name: "William F. Ryan Community Health Center",
    type: "Community Health Center",
    services: [
      { service: "Primary Care", fee: 15 },
      { service: "Dental Care", fee: 25 },
      { service: "Pediatrics", fee: 15 },
      { service: "Women's Health", fee: 20 }
    ],
    location: {
      lat: 40.7912,
      lng: -73.9747,
      address: "110 West 97th Street, New York, NY 10025"
    },
    contact: "(212) 749-1820",
    specialties: ["Family Medicine", "Dental Care", "Pediatrics", "Women's Health"],
    acceptedInsurance: ["Medicare", "Medicaid", "Fidelis", "MetroPlus", "HealthFirst"]
  },
  {
    id: 9,
    name: "The Brooklyn Hospital Center",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Women's Health", fee: 20 },
      { service: "Pediatric Care", fee: 15 }
    ],
    location: {
      lat: 40.6892,
      lng: -73.9775,
      address: "121 DeKalb Avenue, Brooklyn, NY 11201"
    },
    contact: "(718) 250-8000",
    specialties: ["Emergency Medicine", "Obstetrics", "Pediatrics", "Surgery"],
    acceptedInsurance: ["Medicare", "Medicaid", "Fidelis", "HealthFirst", "Blue Cross"]
  },
  {
    id: 10,
    name: "NYC Health + Hospitals/Elmhurst",
    type: "Public Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Women's Health", fee: 20 },
      { service: "Pediatrics", fee: 15 }
    ],
    location: {
      lat: 40.7439,
      lng: -73.8878,
      address: "79-01 Broadway, Elmhurst, NY 11373"
    },
    contact: "(718) 334-4000",
    specialties: ["Emergency Medicine", "Women's Health", "Pediatrics", "Internal Medicine"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  }
];

// Real Eligibility Programs
export const mockEligibilityPrograms: EligibilityProgram[] = [
  {
    id: 1,
    name: "NYC Care",
    description: "A health care access program that guarantees low-cost and no-cost services to New Yorkers who do not qualify for or cannot afford health insurance.",
    requirements: {
      minIncome: 0,
      maxIncome: 25760,
      requiredDocuments: [
        "Proof of Identity",
        "Proof of NYC Residency",
        "Proof of Income or No Income"
      ],
      eligibleStates: ["New York"]
    }
  },
  {
    id: 2,
    name: "NY State of Health Essential Plan",
    description: "Free or very low cost health insurance for lower income New Yorkers who don't qualify for Medicaid or Child Health Plus.",
    requirements: {
      minIncome: 0,
      maxIncome: 27180,
      requiredDocuments: [
        "Proof of Identity",
        "Proof of NY State Residency",
        "Proof of Income",
        "Immigration Status Documentation"
      ],
      eligibleStates: ["New York"]
    }
  }
];