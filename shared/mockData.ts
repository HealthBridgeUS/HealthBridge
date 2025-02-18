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
  },
  {
    id: 8,
    name: "NYU Langone Health - Manhattan",
    type: "Medical Center",
    services: [
      { service: "Primary Care", fee: 40 },
      { service: "Specialty Care", fee: 60 },
      { service: "Diagnostic Services", fee: 75 },
      { service: "Surgery Consultation", fee: 85 }
    ],
    location: {
      lat: 40.7421,
      lng: -73.9739,
      address: "550 First Avenue, New York, NY 10016"
    },
    contact: "(212) 263-7300",
    specialties: ["Internal Medicine", "Surgery", "Cardiology", "Neurology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "Aetna", "UnitedHealthcare"]
  },
  {
    id: 9,
    name: "Mount Sinai Beth Israel",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 75 },
      { service: "Primary Care", fee: 40 },
      { service: "Specialty Care", fee: 65 },
      { service: "Mental Health", fee: 45 }
    ],
    location: {
      lat: 40.7352,
      lng: -73.9816,
      address: "281 First Avenue, New York, NY 10003"
    },
    contact: "(212) 420-2000",
    specialties: ["Emergency Medicine", "Internal Medicine", "Surgery", "Psychiatry"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "Cigna", "UnitedHealthcare"]
  },
  {
    id: 10,
    name: "Montefiore Medical Center - Moses Campus",
    type: "Medical Center",
    services: [
      { service: "Primary Care", fee: 35 },
      { service: "Pediatric Care", fee: 40 },
      { service: "Specialty Care", fee: 60 },
      { service: "Emergency Care", fee: 75 }
    ],
    location: {
      lat: 40.8805,
      lng: -73.8789,
      address: "111 East 210th Street, Bronx, NY 10467"
    },
    contact: "(718) 920-4321",
    specialties: ["Pediatrics", "Cardiology", "Oncology", "Emergency Medicine"],
    acceptedInsurance: ["Medicare", "Medicaid", "Fidelis", "MetroPlus", "UnitedHealthcare"]
  },
  {
    id: 11,
    name: "NYC Health + Hospitals/Elmhurst",
    type: "Public Hospital",
    services: [
      { service: "Primary Care", fee: 30 },
      { service: "Emergency Care", fee: 70 },
      { service: "Women's Health", fee: 45 },
      { service: "Pediatric Care", fee: 35 }
    ],
    location: {
      lat: 40.7439,
      lng: -73.8878,
      address: "79-01 Broadway, Elmhurst, NY 11373"
    },
    contact: "(718) 334-4000",
    specialties: ["Emergency Medicine", "Women's Health", "Pediatrics", "Internal Medicine"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 12,
    name: "BronxCare Health System",
    type: "Hospital Center",
    services: [
      { service: "Primary Care", fee: 35 },
      { service: "Emergency Care", fee: 70 },
      { service: "Dental Care", fee: 55 },
      { service: "Mental Health", fee: 45 }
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
    id: 13,
    name: "The Brooklyn Hospital Center",
    type: "Hospital",
    services: [
      { service: "Primary Care", fee: 35 },
      { service: "Emergency Care", fee: 75 },
      { service: "Women's Health", fee: 45 },
      { service: "Pediatric Care", fee: 40 }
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
    id: 14,
    name: "Kings County Hospital Center",
    type: "Public Hospital",
    services: [
      { service: "Primary Care", fee: 30 },
      { service: "Emergency Care", fee: 70 },
      { service: "Mental Health", fee: 45 },
      { service: "Specialty Care", fee: 55 }
    ],
    location: {
      lat: 40.6558,
      lng: -73.9449,
      address: "451 Clarkson Avenue, Brooklyn, NY 11203"
    },
    contact: "(718) 245-3131",
    specialties: ["Emergency Medicine", "Psychiatry", "Surgery", "Internal Medicine"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "HealthFirst", "Fidelis"]
  },
  {
    id: 15,
    name: "Memorial Sloan Kettering Cancer Center",
    type: "Specialty Hospital",
    services: [
      { service: "Oncology Consultation", fee: 85 },
      { service: "Cancer Screening", fee: 70 },
      { service: "Radiation Therapy Consultation", fee: 80 },
      { service: "Support Services", fee: 45 }
    ],
    location: {
      lat: 40.7642,
      lng: -73.9575,
      address: "1275 York Avenue, New York, NY 10065"
    },
    contact: "(212) 639-2000",
    specialties: ["Oncology", "Radiation Oncology", "Surgical Oncology", "Cancer Care"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "Aetna", "UnitedHealthcare"]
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