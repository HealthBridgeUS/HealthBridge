import type { Clinic, EligibilityProgram } from './schema';

export const mockClinics: Clinic[] = [
  {
    id: 1,
    name: "Community Health Center",
    type: "Primary Care",
    services: [
      { service: "General Checkup", fee: 30 },
      { service: "Vaccination", fee: 25 },
      { service: "Blood Tests", fee: 50 }
    ],
    location: {
      lat: 40.7128,
      lng: -74.0060,
      address: "123 Healthcare Ave, New York, NY 10001"
    },
    contact: "(555) 123-4567",
    specialties: ["Family Medicine", "Pediatrics"]
  },
  {
    id: 2,
    name: "Wellness Clinic",
    type: "Specialty Care",
    services: [
      { service: "Mental Health Consultation", fee: 45 },
      { service: "Physical Therapy", fee: 60 }
    ],
    location: {
      lat: 40.7589,
      lng: -73.9851,
      address: "456 Medical Plaza, New York, NY 10002"
    },
    contact: "(555) 987-6543",
    specialties: ["Mental Health", "Physical Therapy"]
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
