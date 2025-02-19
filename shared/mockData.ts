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
  },
  {
    id: 11,
    name: "Wyckoff Heights Medical Center",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Pediatrics", fee: 15 },
      { service: "Women's Health", fee: 20 }
    ],
    location: {
      lat: 40.7047,
      lng: -73.9170,
      address: "374 Stockholm Street, Brooklyn, NY 11237"
    },
    contact: "(718) 963-7272",
    specialties: ["Emergency Medicine", "Internal Medicine", "Pediatrics", "Obstetrics"],
    acceptedInsurance: ["Medicare", "Medicaid", "Fidelis", "HealthFirst", "MetroPlus"]
  },
  {
    id: 12,
    name: "NYC Health + Hospitals/Woodhull",
    type: "Public Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Mental Health", fee: 20 },
      { service: "Pediatrics", fee: 15 }
    ],
    location: {
      lat: 40.7001,
      lng: -73.9419,
      address: "760 Broadway, Brooklyn, NY 11206"
    },
    contact: "(718) 963-8000",
    specialties: ["Emergency Medicine", "Psychiatry", "Pediatrics", "Internal Medicine"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 13,
    name: "Metropolitan Hospital Center",
    type: "Public Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Mental Health", fee: 20 },
      { service: "Pediatrics", fee: 15 }
    ],
    location: {
      lat: 40.7845,
      lng: -73.9438,
      address: "1901 First Avenue, New York, NY 10029"
    },
    contact: "(212) 423-6262",
    specialties: ["Emergency Medicine", "Internal Medicine", "Pediatrics", "Psychiatry"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 14,
    name: "NYC Health + Hospitals/Lincoln",
    type: "Public Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Specialty Care", fee: 30 },
      { service: "Surgery", fee: 50 }
    ],
    location: {
      lat: 40.8163,
      lng: -73.9265,
      address: "234 East 149th Street, Bronx, NY 10451"
    },
    contact: "(718) 579-5000",
    specialties: ["Emergency Medicine", "Surgery", "Cardiology", "Trauma Care"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 15,
    name: "NYC Health + Hospitals/Queens",
    type: "Public Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Women's Health", fee: 20 },
      { service: "Pediatrics", fee: 15 }
    ],
    location: {
      lat: 40.7516,
      lng: -73.7870,
      address: "82-68 164th Street, Jamaica, NY 11432"
    },
    contact: "(718) 883-3000",
    specialties: ["Emergency Medicine", "Women's Health", "Pediatrics", "Internal Medicine"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 16,
    name: "Maimonides Medical Center",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Specialty Care", fee: 30 },
      { service: "Surgery", fee: 50 }
    ],
    location: {
      lat: 40.6581,
      lng: -73.9823,
      address: "4802 10th Avenue, Brooklyn, NY 11219"
    },
    contact: "(718) 283-6700",
    specialties: ["Emergency Medicine", "Surgery", "Cardiology", "Oncology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 17,
    name: "NewYork-Presbyterian Hospital - Weill Cornell Medical Center",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 20 },
      { service: "Specialty Care", fee: 40 },
      { service: "Surgery", fee: 70 }
    ],
    location: {
      lat: 40.7688,
      lng: -73.9602,
      address: "525 East 68th Street, New York, NY 10065"
    },
    contact: "(212) 746-1000",
    specialties: ["Emergency Medicine", "Surgery", "Cardiology", "Oncology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 18,
    name: "Montefiore Medical Center",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 18 },
      { service: "Specialty Care", fee: 35 },
      { service: "Surgery", fee: 60 }
    ],
    location: {
      lat: 40.8626,
      lng: -73.8861,
      address: "111 East 210th Street, Bronx, NY 10467"
    },
    contact: "(718) 920-4000",
    specialties: ["Emergency Medicine", "Surgery", "Cardiology", "Oncology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 19,
    name: "Northwell Health",
    type: "Hospital Network",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Specialty Care", fee: 30 },
      { service: "Surgery", fee: 50 }
    ],
    location: {
      lat: 40.7836,
      lng: -73.7672,
      address: "Multiple Locations",
    },
    contact: "(516) 321-3000",
    specialties: ["Emergency Medicine", "Surgery", "Cardiology", "Oncology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 20,
    name: "Mount Sinai Hospital",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 20 },
      { service: "Specialty Care", fee: 40 },
      { service: "Surgery", fee: 70 }
    ],
    location: {
      lat: 40.7762,
      lng: -73.9513,
      address: "One Gustave L. Levy Place, New York, NY 10029"
    },
    contact: "(212) 241-1000",
    specialties: ["Emergency Medicine", "Surgery", "Cardiology", "Oncology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 21,
    name: "Lenox Hill Hospital",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 20 },
      { service: "Specialty Care", fee: 40 },
      { service: "Surgery", fee: 70 }
    ],
    location: {
      lat: 40.7643,
      lng: -73.9569,
      address: "100 East 77th Street, New York, NY 10075"
    },
    contact: "(212) 794-2000",
    specialties: ["Emergency Medicine", "Surgery", "Cardiology", "Oncology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 22,
    name: "NewYork-Presbyterian Hospital/Columbia University Irving Medical Center",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 18 },
      { service: "Specialty Care", fee: 35 },
      { service: "Surgery", fee: 60 }
    ],
    location: {
      lat: 40.8075,
      lng: -73.9626,
      address: "177 Fort Washington Avenue, New York, NY 10032"
    },
    contact: "(212) 305-2500",
    specialties: ["Emergency Medicine", "Surgery", "Cardiology", "Oncology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 23,
    name: "NYC Health + Hospitals/Harlem",
    type: "Public Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Mental Health", fee: 20 },
      { service: "Pediatrics", fee: 15 }
    ],
    location: {
      lat: 40.8142,
      lng: -73.9477,
      address: "506 Lenox Avenue, New York, NY 10037"
    },
    contact: "(212) 960-6000",
    specialties: ["Emergency Medicine", "Internal Medicine", "Pediatrics", "Psychiatry"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 24,
    name: "Kings County Hospital Center",
    type: "Public Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Mental Health", fee: 20 },
      { service: "Pediatrics", fee: 15 }
    ],
    location: {
      lat: 40.6666,
      lng: -73.9446,
      address: "451 Clarkson Avenue, Brooklyn, NY 11203"
    },
    contact: "(718) 630-7000",
    specialties: ["Emergency Medicine", "Internal Medicine", "Pediatrics", "Psychiatry"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 25,
    name: "Interfaith Medical Center",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Mental Health", fee: 20 },
      { service: "Pediatrics", fee: 15 }
    ],
    location: {
      lat: 40.6873,
      lng: -73.9349,
      address: "550 Bedford Avenue, Brooklyn, NY 11211"
    },
    contact: "(718) 443-3000",
    specialties: ["Emergency Medicine", "Internal Medicine", "Pediatrics", "Psychiatry"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 26,
    name: "Elmhurst Hospital Center",
    type: "Public Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Mental Health", fee: 20 },
      { service: "Pediatrics", fee: 15 }
    ],
    location: {
      lat: 40.7439,
      lng: -73.8878,
      address: "79-01 Broadway, Elmhurst, NY 11373"
    },
    contact: "(718) 334-4000",
    specialties: ["Emergency Medicine", "Internal Medicine", "Pediatrics", "Psychiatry"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 27,
    name: "Jamaica Hospital Medical Center",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Mental Health", fee: 20 },
      { service: "Pediatrics", fee: 15 }
    ],
    location: {
      lat: 40.7076,
      lng: -73.7943,
      address: "89th Avenue, Jamaica, NY 11418"
    },
    contact: "(718) 206-7000",
    specialties: ["Emergency Medicine", "Internal Medicine", "Pediatrics", "Psychiatry"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 28,
    name: "NYC Health + Hospitals/Coney Island",
    type: "Public Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Mental Health", fee: 20 },
      { service: "Pediatrics", fee: 15 }
    ],
    location: {
      lat: 40.5773,
      lng: -73.9761,
      address: "2601 Ocean Parkway, Brooklyn, NY 11235"
    },
    contact: "(718) 630-7000",
    specialties: ["Emergency Medicine", "Internal Medicine", "Pediatrics", "Psychiatry"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 29,
    name: "Long Island Jewish Medical Center",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Specialty Care", fee: 30 },
      { service: "Surgery", fee: 50 }
    ],
    location: {
      lat: 40.7677,
      lng: -73.7007,
      address: "270-05 76th Avenue, New Hyde Park, NY 11040"
    },
    contact: "(718) 470-7000",
    specialties: ["Emergency Medicine", "Surgery", "Cardiology", "Oncology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 30,
    name: "North Shore University Hospital",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Specialty Care", fee: 30 },
      { service: "Surgery", fee: 50 }
    ],
    location: {
      lat: 40.8315,
      lng: -73.7366,
      address: "300 Community Drive, Manhasset, NY 11030"
    },
    contact: "(516) 626-1000",
    specialties: ["Emergency Medicine", "Surgery", "Cardiology", "Oncology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 31,
    name: "South Nassau Communities Hospital",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Specialty Care", fee: 30 },
      { service: "Surgery", fee: 50 }
    ],
    location: {
      lat: 40.6525,
      lng: -73.6198,
      address: "100 Hospital Place, Oceanside, NY 11572"
    },
    contact: "(516) 570-1000",
    specialties: ["Emergency Medicine", "Surgery", "Cardiology", "Oncology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 32,
    name: "NYU Langone Health",
    type: "Hospital Network",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 20 },
      { service: "Specialty Care", fee: 40 },
      { service: "Surgery", fee: 70 }
    ],
    location: {
      lat: 40.7396,
      lng: -73.9896,
      address: "Multiple Locations",
    },
    contact: "(212) 263-7000",
    specialties: ["Emergency Medicine", "Surgery", "Cardiology", "Oncology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 33,
    name: "St. Barnabas Hospital",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Mental Health", fee: 20 },
      { service: "Pediatrics", fee: 15 }
    ],
    location: {
      lat: 40.8400,
      lng: -73.8868,
      address: "400 East 180th Street, Bronx, NY 10458"
    },
    contact: "(718) 405-4000",
    specialties: ["Emergency Medicine", "Internal Medicine", "Pediatrics", "Psychiatry"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 34,
    name: "NewYork-Presbyterian/Lower Manhattan Hospital",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 20 },
      { service: "Specialty Care", fee: 40 },
      { service: "Surgery", fee: 70 }
    ],
    location: {
      lat: 40.7163,
      lng: -74.0119,
      address: "170 William Street, New York, NY 10038"
    },
    contact: "(212) 746-1000",
    specialties: ["Emergency Medicine", "Surgery", "Cardiology", "Oncology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 35,
    name: "The Hospital for Special Surgery",
    type: "Specialty Hospital",
    services: [
      { service: "Orthopedic Surgery", fee: 100 },
      { service: "Rheumatology", fee: 80 },
      { service: "Physical Therapy", fee: 30 },
      { service: "Sports Medicine", fee: 90 }
    ],
    location: {
      lat: 40.7623,
      lng: -73.9653,
      address: "535 East 70th Street, New York, NY 10021"
    },
    contact: "(212) 606-1000",
    specialties: ["Orthopedics", "Rheumatology", "Sports Medicine"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 36,
    name: "Memorial Sloan Kettering Cancer Center",
    type: "Cancer Hospital",
    services: [
      { service: "Oncology", fee: 150 },
      { service: "Radiation Therapy", fee: 120 },
      { service: "Chemotherapy", fee: 100 },
      { service: "Surgical Oncology", fee: 180 }
    ],
    location: {
      lat: 40.7615,
      lng: -73.9675,
      address: "1275 York Avenue, New York, NY 10065"
    },
    contact: "(212) 639-2000",
    specialties: ["Oncology", "Radiation Oncology", "Surgical Oncology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 37,
    name: "Mount Sinai Beth Israel",
    type: "Hospital",
    services: [
      { service: "EmergencyCare", fee: 0 },
      { service: "Primary Care", fee: 20},
      { service:"Specialty Care", fee: 40 },
      { service: "Surgery", fee: 70 }
    ],
    location: {
      lat: 40.7388,
      lng: -73.9749,
      address: "1676 First Avenue, New York, NY 10128"
    },
    contact: "(212) 420-2000",
    specialties: ["Emergency Medicine", "Surgery", "Cardiology", "Oncology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 38,
    name: "NewYork-Presbyterian Brooklyn Methodist Hospital",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 18 },
      { service: "Specialty Care", fee: 35 },
      { service: "Surgery", fee: 60 }
    ],
    location: {
      lat: 40.6733,
      lng: -73.9648,
      address: "506 6th Street, Brooklyn, NY 11215"
    },
    contact: "(718) 780-3000",
    specialties: ["Emergency Medicine", "Surgery", "Cardiology", "Oncology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 39,
    name: "Maimonides Medical Center",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Specialty Care", fee: 30 },
      { service: "Surgery", fee: 50 }
    ],
    location: {
      lat: 40.6581,
      lng: -73.9823,
      address: "4802 10th Avenue, Brooklyn, NY 11219"
    },
    contact: "(718) 283-6700",
    specialties: ["Emergency Medicine", "Surgery", "Cardiology", "Oncology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 40,
    name: "NYC Health + Hospitals/Gouverneur",
    type: "Public Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Mental Health", fee: 20 },
      { service: "Pediatrics", fee: 15 }
    ],
    location: {
      lat: 40.7120,
      lng: -73.9715,
      address: "227 Madison Street, New York, NY 10002"
    },
    contact: "(212) 561-4000",
    specialties: ["Emergency Medicine", "Internal Medicine", "Pediatrics", "Psychiatry"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 41,
    name: "NYC Health + Hospitals/North Central Bronx",
    type: "Public Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Mental Health", fee: 20 },
      { service: "Pediatrics", fee: 15 }
    ],
    location: {
      lat: 40.8629,
      lng: -73.8854,
      address: "3424 Kossuth Avenue, Bronx, NY 10467"
    },
    contact: "(718) 920-4000",
    specialties: ["Emergency Medicine", "Internal Medicine", "Pediatrics", "Psychiatry"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 42,
    name: "NYC Health + Hospitals/Jacobi",
    type: "Public Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Mental Health", fee: 20 },
      { service: "Pediatrics", fee: 15 }
    ],
    location: {
      lat: 40.8675,
      lng: -73.8547,
      address: "1400 Pelham Parkway South, Bronx, NY 10461"
    },
    contact: "(718) 579-5000",
    specialties: ["Emergency Medicine", "Internal Medicine", "Pediatrics", "Psychiatry"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 43,
    name: "Staten Island University Hospital - South",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Specialty Care", fee: 30 },
      { service: "Surgery", fee: 50 }
    ],
    location: {
      lat: 40.5913,
      lng: -74.1028,
      address: "2810 Victory Boulevard, Staten Island, NY 10314"
    },
    contact: "(718) 226-9000",
    specialties: ["Emergency Medicine", "Surgery", "Cardiology", "Oncology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 44,
    name: "NYC Health + Hospitals/Queens",
    type: "Public Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Mental Health", fee: 20 },
      { service: "Pediatrics", fee: 15 }
    ],
    location: {
      lat: 40.7516,
      lng: -73.7870,
      address: "82-68 164th Street, Jamaica, NY 11432"
    },
    contact: "(718) 883-3000",
    specialties: ["Emergency Medicine", "Internal Medicine", "Pediatrics", "Psychiatry"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 45,
    name: "Brookdale Hospital Medical Center",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Mental Health", fee: 20 },
      { service: "Pediatrics", fee: 15 }
    ],
    location: {
      lat: 40.6740,
      lng: -73.9112,
      address: "1500 Linden Boulevard, Brooklyn, NY 11208"
    },
    contact: "(718) 240-5000",
    specialties: ["Emergency Medicine", "Internal Medicine", "Pediatrics", "Psychiatry"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 46,
    name: "NYU Langone Hospital—Long Island",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 20 },
      { service: "Specialty Care", fee: 40 },
      { service: "Surgery", fee: 70 }
    ],
    location: {
      lat: 40.7809,
      lng: -73.6092,
      address: "900 Hospital Road, Mineola, NY 11501"
    },
    contact: "(516) 663-4000",
    specialties: ["Emergency Medicine", "Surgery", "Cardiology", "Oncology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 47,
    name: "Good Samaritan Hospital Medical Center",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Specialty Care", fee: 30 },
      { service: "Surgery", fee: 50 }
    ],
    location: {
      lat: 40.7606,
      lng: -73.8215,
      address: "1000 Stewart Avenue, West Islip, NY 11795"
    },
    contact: "(631) 333-6000",
    specialties: ["Emergency Medicine", "Surgery", "Cardiology", "Oncology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 48,
    name: "Richmond University Medical Center",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Mental Health", fee: 20 },
      { service: "Surgery", fee: 50 }
    ],
    location: {
      lat: 40.6366,
      lng: -74.1094,
      address: "355 Bard Avenue, Staten Island, NY 10310"
    },
    contact: "(718) 818-1234",
    specialties: ["Emergency Medicine", "Surgery", "Psychiatry", "Internal Medicine"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  },
  {
    id: 49,
    name: "NYC Health + Hospitals/Sea View",
    type: "Rehabilitation Center",
    services: [
      { service: "Rehabilitation", fee: 25 },
      { service: "Physical Therapy", fee: 20 },
      { service: "Occupational Therapy", fee: 20 },
      { service: "Mental Health", fee: 20 }
    ],
    location: {
      lat: 40.6082,
      lng: -74.1043,
      address: "460 Brielle Avenue, Staten Island, NY 10314"
    },
    contact: "(718) 317-3000",
    specialties: ["Rehabilitation Medicine", "Physical Therapy", "Occupational Therapy", "Mental Health"],
    acceptedInsurance: ["Medicare", "Medicaid", "MetroPlus", "Fidelis", "HealthFirst"]
  },
  {
    id: 50,
    name: "Staten Island University Hospital - North",
    type: "Hospital",
    services: [
      { service: "Emergency Care", fee: 0 },
      { service: "Primary Care", fee: 15 },
      { service: "Specialty Care", fee: 30 },
      { service: "Surgery", fee: 50 }
    ],
    location: {
      lat: 40.6228,
      lng: -74.0837,
      address: "475 Seaview Avenue, Staten Island, NY 10305"
    },
    contact: "(718) 226-9000",
    specialties: ["Emergency Medicine", "Surgery", "Cardiology", "Oncology"],
    acceptedInsurance: ["Medicare", "Medicaid", "Blue Cross", "United Healthcare", "Aetna"]
  }
];

// Real Eligibility Programs
export const mockEligibilityPrograms: EligibilityProgram[] = [
  {
    id: 1,
    name: "NYC Care",
    description: "A healthcare access program that guarantees low-cost and no-cost services to New Yorkers who do not qualify for or cannot afford health insurance. Available regardless of immigration status.",
    requirements: {
      minIncome: 0,
      maxIncome: 25760,
      requiredDocuments: [
        "Photo ID (IDNYC, passport, driver's license, or other government ID)",
        "Proof of NYC residency (utility bill, lease agreement, rent receipt)",
        "Proof of household income (pay stubs, tax returns, or letter from employer)",
        "Completed NYC Care application form",
        "Social Security card (if you have one)",
        "Any existing health insurance cards"
      ],
      eligibleStates: ["New York"]
    },
    applicationInstructions: [
      "Call 646-NYC-CARE (646-692-2273) to start your enrollment",
      "Schedule an in-person appointment at any NYC Health + Hospitals location",
      "Bring all required documents to your appointment",
      "Meet with a financial counselor to determine your fees",
      "Select your primary care provider from the NYC Care network",
      "Receive your NYC Care membership card within 2 weeks",
      "Schedule your first primary care appointment"
    ],
    officialLinks: [
      {
        title: "NYC Care Official Website",
        url: "https://www.nyccare.nyc"
      },
      {
        title: "Enroll in NYC Care",
        url: "https://www.nyccare.nyc/enroll/"
      },
      {
        title: "Find NYC Health + Hospitals Locations",
        url: "https://www.nychealthandhospitals.org/locations"
      },
      {
        title: "NYC Care Member Resources",
        url: "https://www.nyccare.nyc/member-resources"
      }
    ]
  },
  {
    id: 2,
    name: "NY State Essential Plan",
    description: "A low-cost health insurance plan for eligible New Yorkers with income too high for Medicaid but under 200% of the federal poverty level. Monthly premiums are $0 or $20 depending on income.",
    requirements: {
      minIncome: 0,
      maxIncome: 27180,
      requiredDocuments: [
        "Government-issued photo ID",
        "Proof of NYS residency (utility bill, lease, etc.)",
        "Social Security card or documentation of legal immigration status",
        "Recent pay stubs or tax returns showing income",
        "Birth certificates for all applying children",
        "Information about any current health insurance"
      ],
      eligibleStates: ["New York"]
    },
    applicationInstructions: [
      "Visit the NY State of Health website or call 1-855-355-5777",
      "Create an account and verify your identity",
      "Complete the online application with household and income information",
      "Upload or submit copies of all required documents",
      "Review available health plans in your area",
      "Select your preferred health plan and primary care provider",
      "Pay your first monthly premium if applicable ($0 or $20)",
      "Wait for your health insurance card to arrive"
    ],
    officialLinks: [
      {
        title: "Essential Plan Information",
        url: "https://info.nystateofhealth.ny.gov/essentialplan"
      },
      {
        title: "NY State of Health Application Portal",
        url: "https://nystateofhealth.ny.gov"
      },
      {
        title: "Find an Enrollment Navigator",
        url: "https://info.nystateofhealth.ny.gov/IPANavigatorSiteLocations"
      },
      {
        title: "Essential Plan Benefits and Costs",
        url: "https://info.nystateofhealth.ny.gov/sites/default/files/Essential%20Plan%20Benefits%20and%20Cost-Sharing.pdf"
      }
    ]
  },
  {
    id: 3,
    name: "Medicaid",
    description: "A comprehensive health coverage program for eligible low-income New York residents, offering free or very low-cost healthcare services.",
    requirements: {
      minIncome: 0,
      maxIncome: 18754,
      requiredDocuments: [
        "Government-issued photo ID",
        "Proof of NYS residency",
        "Social Security card",
        "Birth certificate",
        "Recent pay stubs",
        "Bank statements",
        "Rent/mortgage documents"
      ],
      eligibleStates: ["New York"]
    },
    applicationInstructions: [
      "Choose your application method: online, by phone, or in person at your local Department of Social Services",
      "If applying online, create an account at NY State of Health website",
      "Fill out the complete Medicaid application form with personal and financial information",
      "Gather and submit all required documentation",
      "Complete a face-to-face interview if required by your local office",
      "Receive your eligibility determination (usually within 45 days)",
      "If approved, select a Medicaid managed care plan",
      "Schedule an appointment with your chosen primary care provider"
    ],
    officialLinks: [
      {
        title: "NY Medicaid Program",
        url: "https://www.health.ny.gov/health_care/medicaid/"
      },
      {
        title: "Apply for Medicaid Online",
        url: "https://nystateofhealth.ny.gov/apply"
      },
      {
        title: "Find Local Department of Social Services",
        url: "https://www.health.ny.gov/health_care/medicaid/ldss.htm"
      },
      {
        title: "Medicaid Managed Care Plans",
        url: "https://www.health.ny.gov/health_care/managed_care/plans/mcp_dir_by_cnty.htm"
      },
      {
        title: "Medicaid Member Handbook",
        url: "https://www.health.ny.gov/health_care/medicaid/program/medicaid_health_homes/docs/hh_mbr_handbook.pdf"
      }
    ]
  }
];