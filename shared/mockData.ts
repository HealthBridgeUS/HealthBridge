import type { Clinic, EligibilityProgram } from './schema';

export const mockClinics: Clinic[] = [
  {
    id: 1,
    name: "Ryan Health - NENA",
    type: "Community Health Center",
    services: [
      { service: "Primary Care Visit", fee: 35 },
      { service: "Pediatric Care", fee: 30 },
      { service: "Women's Health", fee: 40 },
      { service: "Mental Health Counseling", fee: 45 }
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
    id: 2,
    name: "Charles B. Wang Community Health Center - Chinatown",
    type: "Community Health Center",
    services: [
      { service: "Primary Care", fee: 30 },
      { service: "Dental Care", fee: 65 },
      { service: "Pediatrics", fee: 35 },
      { service: "Mental Health", fee: 40 }
    ],
    location: {
      lat: 40.7157,
      lng: -73.9965,
      address: "268 Canal Street, New York, NY 10013"
    },
    contact: "(212) 379-6998",
    specialties: ["Internal Medicine", "Pediatrics", "Dental Care", "Mental Health"],
    acceptedInsurance: ["Medicaid", "Medicare", "Fidelis", "HealthFirst", "MetroPlus"]
  },
  {
    id: 3,
    name: "NYC Health + Hospitals/Bellevue",
    type: "Public Hospital",
    services: [
      { service: "Primary Care", fee: 35 },
      { service: "Emergency Care", fee: 75 },
      { service: "Specialty Care", fee: 50 },
      { service: "Mental Health", fee: 45 }
    ],
    location: {
      lat: 40.7392,
      lng: -73.9765,
      address: "462 First Avenue, New York, NY 10016"
    },
    contact: "(212) 562-4141",
    specialties: ["Emergency Medicine", "Internal Medicine", "Surgery", "Psychiatry"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "HealthFirst", "Fidelis", "UnitedHealthcare"]
  },
  {
    id: 4,
    name: "Callen-Lorde Community Health Center",
    type: "LGBTQ+ Healthcare",
    services: [
      { service: "Primary Care", fee: 35 },
      { service: "Sexual Health", fee: 40 },
      { service: "Mental Health", fee: 45 },
      { service: "Hormone Therapy", fee: 50 }
    ],
    location: {
      lat: 40.7419,
      lng: -73.9958,
      address: "356 West 18th Street, New York, NY 10011"
    },
    contact: "(212) 271-7200",
    specialties: ["LGBTQ+ Healthcare", "Sexual Health", "Mental Health", "Primary Care"],
    acceptedInsurance: ["Medicaid", "Medicare", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 5,
    name: "Institute for Family Health - Sidney Hillman/Phillips Family Practice",
    type: "Family Health Center",
    services: [
      { service: "Family Medicine", fee: 35 },
      { service: "Pediatrics", fee: 30 },
      { service: "Women's Health", fee: 40 },
      { service: "Mental Health", fee: 45 }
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
    id: 6,
    name: "William F. Ryan Community Health Center",
    type: "Community Health Center",
    services: [
      { service: "Primary Care", fee: 35 },
      { service: "Dental Care", fee: 60 },
      { service: "Pediatrics", fee: 30 },
      { service: "Women's Health", fee: 40 }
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
    id: 7,
    name: "Community Healthcare Network - Helen B. Atkinson Health Center",
    type: "Community Health Center",
    services: [
      { service: "Primary Care", fee: 35 },
      { service: "HIV Care", fee: 40 },
      { service: "Women's Health", fee: 45 },
      { service: "Mental Health", fee: 40 }
    ],
    location: {
      lat: 40.8144,
      lng: -73.9361,
      address: "81 West 115th Street, New York, NY 10026"
    },
    contact: "(212) 426-0088",
    specialties: ["Primary Care", "HIV/AIDS Care", "Women's Health", "Mental Health"],
    acceptedInsurance: ["Medicaid", "Medicare", "MetroPlus", "Fidelis", "HealthFirst"]
  }
];

export const mockEligibilityPrograms: EligibilityProgram[] = [
  {
    id: 1,
    name: "Medicaid",
    description: "Federal and state program that provides health coverage to eligible low-income adults, children, pregnant women, elderly adults and people with disabilities.",
    requirements: {
      minIncome: 0,
      maxIncome: 17131,
      requiredDocuments: ["ID", "Proof of Income", "Residency Proof"],
      eligibleStates: ["New York", "California", "Texas"]
    }
  },
  {
    id: 2,
    name: "Child Health Plus",
    description: "New York State's health insurance plan for kids. Children in families with modest incomes can get health insurance through Child Health Plus.",
    requirements: {
      minIncome: 0,
      maxIncome: 45000,
      requiredDocuments: ["Child's Birth Certificate", "Proof of Income", "NY Residency"],
      eligibleStates: ["New York"]
    }
  }
];