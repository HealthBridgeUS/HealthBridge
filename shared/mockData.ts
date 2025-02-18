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
    specialties: ["Family Medicine", "Pediatrics"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "Aetna"]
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
    specialties: ["Mental Health", "Physical Therapy"],
    acceptedInsurance: ["Medicare", "United Healthcare", "Cigna"]
  },
  {
    id: 3,
    name: "Family Care Medical Center",
    type: "Primary Care",
    services: [
      { service: "Family Medicine", fee: 40 },
      { service: "Prenatal Care", fee: 55 },
      { service: "Pediatric Care", fee: 35 }
    ],
    location: {
      lat: 40.7282,
      lng: -73.9937,
      address: "789 Family Health Blvd, New York, NY 10003"
    },
    contact: "(555) 234-5678",
    specialties: ["Family Medicine", "Obstetrics", "Pediatrics"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "Aetna", "United Healthcare"]
  },
  {
    id: 4,
    name: "Dental & Vision Center",
    type: "Specialty Care",
    services: [
      { service: "Dental Cleaning", fee: 70 },
      { service: "Eye Examination", fee: 50 },
      { service: "Dental X-Ray", fee: 45 }
    ],
    location: {
      lat: 40.7549,
      lng: -73.9840,
      address: "321 Vision Street, New York, NY 10004"
    },
    contact: "(555) 345-6789",
    specialties: ["Dental Care", "Optometry"],
    acceptedInsurance: ["Delta Dental", "VSP", "Blue Cross"]
  },
  {
    id: 5,
    name: "Women's Health Clinic",
    type: "Specialty Care",
    services: [
      { service: "Gynecology Exam", fee: 65 },
      { service: "Mammogram", fee: 80 },
      { service: "Family Planning", fee: 40 }
    ],
    location: {
      lat: 40.7429,
      lng: -74.0034,
      address: "567 Women's Health Way, New York, NY 10005"
    },
    contact: "(555) 456-7890",
    specialties: ["Women's Health", "Obstetrics", "Gynecology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Aetna", "United Healthcare"]
  },
  {
    id: 6,
    name: "Urgent Care Plus",
    type: "Urgent Care",
    services: [
      { service: "Urgent Care Visit", fee: 75 },
      { service: "X-Ray Services", fee: 60 },
      { service: "Lab Tests", fee: 45 }
    ],
    location: {
      lat: 40.7519,
      lng: -73.9940,
      address: "890 Emergency Lane, New York, NY 10006"
    },
    contact: "(555) 567-8901",
    specialties: ["Urgent Care", "Emergency Medicine"],
    acceptedInsurance: ["Medicare", "Blue Cross", "Aetna", "Cigna", "United Healthcare"]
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