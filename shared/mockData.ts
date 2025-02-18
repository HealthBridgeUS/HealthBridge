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
    name: "Kings County Hospital Center",
    type: "Public Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Mental Health", fee: 20 },
      { service: "Women's Health", fee: 25 }
    ],
    location: {
      lat: 40.6558,
      lng: -73.9449,
      address: "451 Clarkson Avenue, Brooklyn, NY 11203"
    },
    contact: "(718) 245-3131",
    specialties: ["Emergency Medicine", "Psychiatry", "Women's Health", "Internal Medicine"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 3,
    name: "Gotham Health, Cumberland",
    type: "Community Health Center",
    services: [
      { service: "Primary Care", fee: 15 },
      { service: "Pediatrics", fee: 15 },
      { service: "Women's Health", fee: 20 },
      { service: "Dental Care", fee: 25 }
    ],
    location: {
      lat: 40.6953,
      lng: -73.9771,
      address: "100 North Portland Avenue, Brooklyn, NY 11205"
    },
    contact: "(718) 260-7500",
    specialties: ["Family Medicine", "Pediatrics", "Women's Health", "Dental Care"],
    acceptedInsurance: ["Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 4,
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
    id: 5,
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