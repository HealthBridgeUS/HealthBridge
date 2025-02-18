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
    specialties: ["Family Medicine", "Obstetrics", "Pediatrics"]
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
    specialties: ["Dental Care", "Optometry"]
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
    specialties: ["Women's Health", "Obstetrics", "Gynecology"]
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
    specialties: ["Urgent Care", "Emergency Medicine"]
  },
  {
    id: 7,
    name: "Pediatric Wellness Center",
    type: "Primary Care",
    services: [
      { service: "Child Checkup", fee: 35 },
      { service: "Child Immunization", fee: 20 },
      { service: "Developmental Screening", fee: 40 }
    ],
    location: {
      lat: 40.7234,
      lng: -73.9873,
      address: "789 Kids Health Lane, New York, NY 10007"
    },
    contact: "(555) 789-0123",
    specialties: ["Pediatrics", "Child Development"]
  },
  {
    id: 8,
    name: "Cardiology & Diabetes Center",
    type: "Specialty Care",
    services: [
      { service: "Heart Screening", fee: 75 },
      { service: "Diabetes Management", fee: 55 },
      { service: "Blood Pressure Monitoring", fee: 30 }
    ],
    location: {
      lat: 40.7645,
      lng: -73.9776,
      address: "321 Heart Health Blvd, New York, NY 10008"
    },
    contact: "(555) 234-5678",
    specialties: ["Cardiology", "Endocrinology"]
  },
  {
    id: 9,
    name: "Senior Care Specialists",
    type: "Specialty Care",
    services: [
      { service: "Geriatric Assessment", fee: 65 },
      { service: "Memory Care", fee: 70 },
      { service: "Arthritis Treatment", fee: 55 }
    ],
    location: {
      lat: 40.7820,
      lng: -73.9591,
      address: "567 Elder Care Way, New York, NY 10009"
    },
    contact: "(555) 345-6789",
    specialties: ["Geriatrics", "Rheumatology"]
  },
  {
    id: 10,
    name: "Affordable Dental Care",
    type: "Dental",
    services: [
      { service: "Basic Cleaning", fee: 45 },
      { service: "Dental Exam", fee: 35 },
      { service: "Emergency Dental Care", fee: 80 }
    ],
    location: {
      lat: 40.7512,
      lng: -73.9897,
      address: "890 Smile Street, New York, NY 10010"
    },
    contact: "(555) 456-7890",
    specialties: ["General Dentistry", "Emergency Dental"]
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