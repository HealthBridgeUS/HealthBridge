export interface InsurancePlan {
  name: string;
  tier?: string;
  premium?: string;
  deductible?: string;
  outOfPocketMax?: string;
  copays?: string;
  bestFor?: string;
}

export interface InsuranceProvider {
  id: string;
  name: string;
  category: 'medicaid' | 'marketplace' | 'medicare' | 'bcbs' | 'national' | 'regional' | 'dual-eligible';
  description: string;
  members?: string;
  states: string;
  website?: string;
  phone?: string;
  keyFeatures: string[];
  plans?: InsurancePlan[];
  specialPrograms?: string[];
  alerts?: string[];
  lowIncomeOptions?: boolean;
}

export const insuranceProviders: InsuranceProvider[] = [
  // MEDICAID MANAGED CARE ORGANIZATIONS
  {
    id: "centene",
    name: "Centene Corporation (Ambetter)",
    category: "medicaid",
    description: "Nation's largest Medicaid MCO serving 13 million Medicaid members across 30 states. Also leads ACA marketplace with 5.8 million members through Ambetter brand.",
    members: "13 million Medicaid, 5.8 million Marketplace",
    states: "30 states (AL, AR, AZ, CA, FL, GA, IL, IN, KS, KY, LA, MA, MI, MO, MS, NC, NE, NH, NM, NV, NY, OH, OK, PA, SC, TN, TX, VA, WA, WI)",
    website: "https://www.centene.com",
    keyFeatures: [
      "$0 premium Medicaid plans",
      "My Health Pays® rewards up to $500/year",
      "Bronze, Silver, and Gold marketplace tiers",
      "Local branded plans (Peach State, Absolute Total Care, Sunflower)"
    ],
    plans: [
      { name: "Medicaid", tier: "Medicaid", premium: "$0", copays: "$0 (state-dependent)" },
      { name: "Ambetter Bronze", tier: "Bronze", premium: "Lowest", deductible: "Highest" },
      { name: "Ambetter Silver", tier: "Silver", premium: "Moderate", deductible: "Moderate" },
      { name: "Ambetter Gold", tier: "Gold", premium: "Higher", deductible: "Lower" }
    ],
    lowIncomeOptions: true
  },
  {
    id: "molina",
    name: "Molina Healthcare",
    category: "medicaid",
    description: "Nonprofit insurer serving 5.3+ million members across 19 states with 90% Medicaid-focused membership.",
    members: "5.3+ million",
    states: "19 states",
    website: "https://www.molinahealthcare.com",
    keyFeatures: [
      "$0 premium Medicaid",
      "$0 copays in most states",
      "Primary care, behavioral health, prescriptions",
      "Dental and vision services included"
    ],
    plans: [
      { name: "Molina Medicaid", premium: "$0", copays: "$0" }
    ],
    alerts: ["Exiting Virginia Medicaid operations as of July 2025"],
    lowIncomeOptions: true
  },
  {
    id: "caresource",
    name: "CareSource",
    category: "medicaid",
    description: "Nonprofit MCO headquartered in Ohio, operating across 6 states with specialized programs for behavioral health and dual-eligible members.",
    members: "2+ million",
    states: "Georgia, Indiana, Michigan, Nevada, Ohio, Arkansas",
    website: "https://www.caresource.com",
    keyFeatures: [
      "$0 premium Medicaid",
      "OhioRISE behavioral health program for youth",
      "MyCare Ohio dual-eligible program",
      "Healthy Indiana Plan (HIP) coverage"
    ],
    specialPrograms: [
      "OhioRISE (behavioral health for youth)",
      "MyCare Ohio (dual-eligible)",
      "Healthy Indiana Plan (HIP)",
      "Georgia Pathways to Coverage"
    ],
    lowIncomeOptions: true
  },
  {
    id: "amerigroup",
    name: "Amerigroup (Elevance Health/Wellpoint)",
    category: "medicaid",
    description: "Nation's largest provider of healthcare for public programs, covering 7.7 million members across 26 states.",
    members: "7.7 million",
    states: "26 states",
    website: "https://www.amerigroup.com",
    keyFeatures: [
      "$0 premium Medicaid",
      "OTC cards with $20 monthly allowances",
      "GED exam vouchers",
      "Transportation services"
    ],
    specialPrograms: [
      "Georgia Families program",
      "NJ FamilyCare"
    ],
    lowIncomeOptions: true
  },
  {
    id: "lacare",
    name: "L.A. Care Health Plan",
    category: "medicaid",
    description: "Largest public health plan in Los Angeles County providing Medi-Cal coverage to over 2.6 million members.",
    members: "2.6 million",
    states: "California (Los Angeles County)",
    website: "https://www.lacare.org",
    keyFeatures: [
      "$0 premium Medi-Cal coverage",
      "8,000+ specialists network",
      "60+ hospitals",
      "24/7 nurse advice lines",
      "Dental, vision, mental health included"
    ],
    lowIncomeOptions: true
  },
  {
    id: "countycare",
    name: "CountyCare",
    category: "medicaid",
    description: "Cook County, Illinois Medicaid plan serving nearly 400,000 members as Illinois's highest-rated plan with 4/5 NCQA rating.",
    members: "400,000",
    states: "Illinois (Cook County)",
    website: "https://www.countycare.com",
    keyFeatures: [
      "$0 premium Medicaid",
      "4/5 NCQA rating (highest in Illinois)",
      "Free LASIK surgery",
      "Visa cash rewards for preventive services",
      "6,600+ PCPs, 26,000+ specialists"
    ],
    lowIncomeOptions: true
  },
  {
    id: "chpw",
    name: "Community Health Plan of Washington",
    category: "medicaid",
    description: "Apple Health (Washington Medicaid) coverage statewide with unique value-added benefits.",
    states: "Washington (statewide)",
    website: "https://www.chpw.org",
    keyFeatures: [
      "$0 premium Apple Health",
      "Three-month prenatal vitamin supplies",
      "Free car seats",
      "Gift cards for well-child visits"
    ],
    lowIncomeOptions: true
  },

  // MAJOR NATIONAL COMMERCIAL INSURERS
  {
    id: "unitedhealthcare",
    name: "UnitedHealthcare",
    category: "national",
    description: "Largest national insurer with 46+ million medical members, marketplace plans in 27 states, and Medicare Advantage in all 50 states.",
    members: "46+ million medical, 9.9 million Medicare Advantage",
    states: "All 50 states (Medicare Advantage), 27 states (Marketplace)",
    website: "https://www.uhc.com",
    keyFeatures: [
      "$0 unlimited virtual urgent care 24/7",
      "Prescriptions starting at $8-$10/month for generics",
      "Up to $250 healthy activity rewards",
      "90% of marketplace members receive subsidies",
      "50%+ pay $0 monthly premium"
    ],
    plans: [
      { name: "Essential (Bronze)", tier: "Bronze", premium: "Lowest", deductible: "Highest", bestFor: "Basic catastrophic coverage" },
      { name: "Value", tier: "Silver/Bronze", premium: "Low", deductible: "High", bestFor: "HSA-eligible, regular care" },
      { name: "Standard", tier: "All metals", premium: "Moderate", deductible: "Moderate", bestFor: "All metal levels available" },
      { name: "Advantage", tier: "Silver/Gold", premium: "Higher", deductible: "Lower", bestFor: "Frequent care needs" },
      { name: "Copay Focus", tier: "Gold/Platinum", premium: "Highest", deductible: "$0 medical", bestFor: "Predictable costs" }
    ],
    lowIncomeOptions: true
  },
  {
    id: "cigna",
    name: "Cigna Healthcare",
    category: "national",
    description: "Major national insurer serving ~19 million medical customers with marketplace plans in 11 states.",
    members: "~19 million",
    states: "AZ, CO, FL, GA, IL, IN, MS, NC, TN, TX, VA (Marketplace)",
    website: "https://www.cigna.com",
    keyFeatures: [
      "$0 virtual urgent care through MDLIVE 24/7",
      "Enhanced Diabetes Care plans with $0 insulin",
      "Patient Assurance Program: $25 max for 30-day insulin",
      "Take Control Rewards debit card incentives"
    ],
    plans: [
      { name: "Cigna Connect", tier: "Bronze/Silver/Gold", bestFor: "Local network coverage" },
      { name: "Open Access Plus", tier: "Bronze/Silver/Gold", bestFor: "National PPO-style network" }
    ],
    alerts: ["Selling Medicare Advantage business to HCSC for $3.7 billion, expected early 2025"],
    lowIncomeOptions: true
  },
  {
    id: "aetna",
    name: "Aetna (CVS Health)",
    category: "national",
    description: "Major insurer now focused on Medicare, Medicaid, and employer plans after exiting ACA individual marketplace.",
    members: "Millions across Medicare, Medicaid, and employer markets",
    states: "44 states + D.C. (Medicare Advantage)",
    website: "https://www.aetna.com",
    keyFeatures: [
      "83% of beneficiaries have access to $0 premium MA plans",
      "CVS integration (9,000+ pharmacies, 1,000+ MinuteClinics)",
      "SilverScript Choice Part D: $0 premium in 33 states",
      "$2,000 annual drug cost cap"
    ],
    plans: [
      { name: "Medicare Advantage HMO", tier: "Medicare", premium: "$0 (most plans)" },
      { name: "Medicare Advantage PPO", tier: "Medicare", premium: "Varies" },
      { name: "SilverScript Choice Part D", tier: "Part D", premium: "$0 in 33 states for Extra Help" }
    ],
    specialPrograms: ["Aetna Better Health (Medicaid)"],
    alerts: ["EXITED ACA individual marketplace as of December 31, 2025 - affecting 1 million members in 17 states"],
    lowIncomeOptions: false
  },
  {
    id: "elevance",
    name: "Elevance Health (Anthem/Wellpoint)",
    category: "national",
    description: "Largest for-profit BCBS member with 46.8+ million members operating under Anthem BCBS and Wellpoint brands.",
    members: "46.8+ million",
    states: "14 Anthem BCBS states (CA, CO, CT, GA, IN, KY, LA, ME, MO, NV, NH, NY, OH, VA, WI) + expanding Wellpoint markets",
    website: "https://www.elevancehealth.com",
    keyFeatures: [
      "9 out of 10 Medicare plans at $0 premium",
      "$0 PCP copays on nearly all plans",
      "Everyday Options Allowance cards for OTC, groceries, utilities",
      "2.9 million Medicare Advantage members"
    ],
    plans: [
      { name: "Anthem BCBS Marketplace", tier: "Bronze/Silver/Gold" },
      { name: "Wellpoint ACA", tier: "Bronze/Silver/Gold", bestFor: "Florida, Texas, Maryland markets" },
      { name: "Medicare Advantage", tier: "Medicare", premium: "$0 (90% of plans)" }
    ],
    alerts: ["2025 expansion: Wellpoint ACA plans now in Florida (24 counties), Texas (24 counties), Maryland (all counties)"],
    lowIncomeOptions: true
  },

  // BLUE CROSS BLUE SHIELD NETWORK
  {
    id: "bcbs-michigan",
    name: "Blue Cross Blue Shield of Michigan",
    category: "bcbs",
    description: "Covers all 83 Michigan counties with 38 marketplace plans, the only insurer offering PPO plans statewide.",
    members: "4.7+ million",
    states: "Michigan (all 83 counties)",
    website: "https://www.bcbsm.com",
    keyFeatures: [
      "Only statewide PPO option in Michigan",
      "38 marketplace plans (4 Gold, 17 Silver, 14 Bronze)",
      "65%+ of individual members receive subsidies",
      "BlueCard nationwide access"
    ],
    plans: [
      { name: "Bronze", tier: "Bronze", premium: "Lowest" },
      { name: "Silver", tier: "Silver", premium: "Moderate" },
      { name: "Gold", tier: "Gold", premium: "Higher" }
    ],
    lowIncomeOptions: true
  },
  {
    id: "bcbs-texas",
    name: "Blue Cross Blue Shield of Texas",
    category: "bcbs",
    description: "Serves 8 million members across all 254 Texas counties with HMO options statewide.",
    members: "8 million",
    states: "Texas (all 254 counties)",
    website: "https://www.bcbstx.com",
    keyFeatures: [
      "Blue Advantage HMO statewide",
      "MyBlue Health HMO (18 counties, expanding 2026)",
      "Medicare Advantage in 228 counties",
      "D-SNP plans with transportation and meals"
    ],
    specialPrograms: [
      "Home-delivered meals",
      "Transportation services",
      "Healthy grocery allowances"
    ],
    lowIncomeOptions: true
  },
  {
    id: "florida-blue",
    name: "Florida Blue",
    category: "bcbs",
    description: "Florida's Blue Cross Blue Shield licensee operating in all 67 counties with multiple plan types.",
    states: "Florida (all 67 counties)",
    website: "https://www.floridablue.com",
    keyFeatures: [
      "PPO (BlueOptions), POS (BlueCare), HMO, EPO options",
      "Value Choice Providers offer $0 primary care visits",
      "Comprehensive coverage statewide"
    ],
    plans: [
      { name: "BlueOptions (PPO)", tier: "Various" },
      { name: "BlueCare (POS)", tier: "Various" },
      { name: "Florida Blue HMO", tier: "Various" },
      { name: "Florida Blue EPO", tier: "Various" }
    ],
    alerts: ["Enhanced premium tax credits expired December 31, 2025 - premiums may increase significantly"],
    lowIncomeOptions: true
  },
  {
    id: "bcbs-northcarolina",
    name: "Blue Cross Blue Shield of North Carolina",
    category: "bcbs",
    description: "Only insurer offering ACA plans in all 100 North Carolina counties since 2014.",
    states: "North Carolina (all 100 counties)",
    website: "https://www.bluecrossnc.com",
    keyFeatures: [
      "Only statewide ACA coverage in NC",
      "2025 rate increase just 3% (below 7% national average)",
      "86% of customers qualify for subsidies",
      "Local networks $80-$200/month cheaper than PPO"
    ],
    plans: [
      { name: "Blue Local", tier: "Various", bestFor: "Lower cost, local network" },
      { name: "Blue Home", tier: "Various", bestFor: "Lower cost, local network" },
      { name: "Blue Value", tier: "Various", bestFor: "Lower cost, local network" },
      { name: "Standard PPO", tier: "Various", bestFor: "Broader network access" }
    ],
    lowIncomeOptions: true
  },
  {
    id: "highmark",
    name: "Highmark BCBS",
    category: "bcbs",
    description: "Regional BCBS serving Pennsylvania, Delaware, West Virginia, and New York with high subsidy qualification rates.",
    states: "Pennsylvania, Delaware, West Virginia, New York",
    website: "https://www.highmark.com",
    keyFeatures: [
      "90% qualify for subsidies in West Virginia",
      "Bronze, Silver, and Gold options",
      "BlueCard nationwide access"
    ],
    lowIncomeOptions: true
  },
  {
    id: "independence-blue-cross",
    name: "Independence Blue Cross",
    category: "bcbs",
    description: "Philadelphia region BCBS serving five Pennsylvania counties with tiered network options.",
    states: "Pennsylvania (5 counties - Philadelphia region)",
    website: "https://www.ibx.com",
    keyFeatures: [
      "Keystone HMO Proactive with tiered network",
      "75% of doctors in lowest-cost Tier 1 Preferred",
      "Up to $300/year for healthy activities",
      "$0 virtual care through Teladoc"
    ],
    lowIncomeOptions: true
  },

  // MEDICARE-FOCUSED INSURERS
  {
    id: "humana",
    name: "Humana",
    category: "medicare",
    description: "Medicare Advantage leader covering 48 states + D.C. + Puerto Rico with 793 plans. Exited ACA marketplace to focus exclusively on Medicare.",
    states: "48 states + D.C. + Puerto Rico",
    website: "https://www.humana.com",
    keyFeatures: [
      "Average MA premium ~$14/month projected for 2026",
      "Part D drug cap: $2,000/year (2025)",
      "Part B Giveback available in 35 states",
      "Humana Full Access PPO in 20 states",
      "Healthy Options Allowance cards for groceries/utilities"
    ],
    plans: [
      { name: "Humana HMO", tier: "Medicare", premium: "$0-50/month" },
      { name: "Humana PPO", tier: "Medicare", premium: "Varies" },
      { name: "Humana Full Access PPO", tier: "Medicare", bestFor: "Same copay in/out of network" },
      { name: "Humana D-SNP", tier: "Medicare/Medicaid", premium: "$0" }
    ],
    alerts: ["Star ratings dropped - only 25% of MA members in 4+ star plans (down from 94% in 2024)"],
    lowIncomeOptions: true
  },
  {
    id: "kaiser",
    name: "Kaiser Permanente",
    category: "regional",
    description: "Unique integrated care model with 12.6 million members across 8 regions, combining insurance, hospitals, and physicians.",
    members: "12.6 million",
    states: "California (Northern & Southern), Colorado, Georgia, Hawaii, Mid-Atlantic, Northwest, Washington",
    website: "https://www.kp.org",
    keyFeatures: [
      "Integrated prepaid model - no fee-for-service",
      "40 hospitals, 609 medical facilities",
      "25,270+ salaried physicians",
      "Single electronic health record (KP HealthConnect)",
      "4.5/5 Star rating for California Medicare"
    ],
    plans: [
      { name: "Kaiser Bronze", tier: "Bronze" },
      { name: "Kaiser Silver", tier: "Silver" },
      { name: "Kaiser Gold", tier: "Gold" },
      { name: "Kaiser Platinum", tier: "Platinum" },
      { name: "Kaiser Dual Complete", tier: "Medicare/Medicaid", premium: "$0 drug copays" }
    ],
    specialPrograms: ["Kaiser Dual Complete for dual-eligibles"],
    alerts: ["2025 expansion: Joint venture with Renown Health bringing coverage to northern Nevada by 2026"],
    lowIncomeOptions: true
  },

  // REGIONAL POWERHOUSES
  {
    id: "upmc",
    name: "UPMC Health Plan",
    category: "regional",
    description: "Pennsylvania-based insurer serving 4.1 million members, ranked #1 in Medicare Advantage satisfaction for 2023-2025.",
    members: "4.1 million",
    states: "Pennsylvania",
    website: "https://www.upmchealthplan.com",
    keyFeatures: [
      "J.D. Power #1 ranking for MA satisfaction 2023-2025",
      "Flex Spend Cards for OTC, fitness, dental",
      "$0 Tier 1/Tier 2 prescription copays",
      "UPMC for You Medicaid coverage"
    ],
    plans: [
      { name: "UPMC for Life Medicare", tier: "Medicare" },
      { name: "UPMC for Life D-SNP", tier: "Medicare/Medicaid", premium: "$0" },
      { name: "UPMC for You", tier: "Medicaid", premium: "$0" }
    ],
    lowIncomeOptions: true
  },
  {
    id: "priority-health",
    name: "Priority Health",
    category: "regional",
    description: "Michigan insurer ranked #1 in customer satisfaction per Newsweek 2025 with 4/5 CMS stars.",
    states: "Michigan",
    website: "https://www.priorityhealth.com",
    keyFeatures: [
      "#1 customer satisfaction (Newsweek 2025)",
      "4/5 CMS stars",
      "$0 virtual urgent care",
      "Narrow network options with Corewell Health"
    ],
    specialPrograms: [
      "MIChild",
      "Healthy Michigan Plan",
      "Children's Special Health Care Services"
    ],
    lowIncomeOptions: true
  },
  {
    id: "healthpartners",
    name: "HealthPartners",
    category: "regional",
    description: "Consumer-governed nonprofit serving Minnesota, Wisconsin, Iowa, and the Dakotas with Part B premium giveback options.",
    states: "Minnesota, Wisconsin, Iowa, North Dakota, South Dakota",
    website: "https://www.healthpartners.com",
    keyFeatures: [
      "Consumer-governed nonprofit",
      "Part B premium giveback ($50.80-$75/month)",
      "Alpine, Peak, Select, Cornerstone network options",
      "Available through MNsure"
    ],
    plans: [
      { name: "Journey Medicare", tier: "Medicare", bestFor: "Part B giveback up to $900/year" }
    ],
    lowIncomeOptions: true
  },
  {
    id: "selecthealth",
    name: "SelectHealth (Intermountain Health)",
    category: "regional",
    description: "Intermountain Health's insurance arm covering 1+ million members with full access to their healthcare network.",
    members: "1+ million",
    states: "Utah, Idaho, Nevada, Colorado",
    website: "https://www.selecthealth.org",
    keyFeatures: [
      "Full Intermountain Health network access",
      "SelectHealth 5900 Silver: $0 deductible",
      "$0 PCP and mental health copays",
      "Bronze 0 Copay plans available"
    ],
    plans: [
      { name: "SelectHealth 5900 Silver", tier: "Silver", deductible: "$0", copays: "$0 PCP/mental health" },
      { name: "Bronze 0 Copay", tier: "Bronze", copays: "$0" }
    ],
    lowIncomeOptions: true
  },

  // MARKETPLACE INNOVATORS
  {
    id: "oscar",
    name: "Oscar Health",
    category: "marketplace",
    description: "Tech-enabled marketplace disruptor with 2.1 million members across 18 states, known for specialized condition-specific plans.",
    members: "2.1 million",
    states: "18 states",
    website: "https://www.hioscar.com",
    keyFeatures: [
      "Net Promoter Score of 66 (industry average: 3)",
      "$0 premium plans available with subsidies",
      "24/7 telehealth through Oscar app",
      "Oscar Care Guides for personalized support",
      "$0 primary care visits (many plans)"
    ],
    plans: [
      { name: "Buena Salud", tier: "Various", bestFor: "Spanish-first experience for Hispanic/Latino members" },
      { name: "Diabetes Care", tier: "Various", bestFor: "$0 endocrinologist, medications, supplies" },
      { name: "Breathe Easy", tier: "Various", bestFor: "Pulmonary condition management" },
      { name: "Multi-Condition Plan", tier: "Various", bestFor: "Diabetes, pulmonary, cardiovascular - $0 specialists" }
    ],
    specialPrograms: ["HelloMeno launching 2026 - first menopause-focused health plan"],
    lowIncomeOptions: true
  },
  {
    id: "sendero",
    name: "Sendero Health Plans",
    category: "marketplace",
    description: "Texas's only 4-star marketplace plan offering nonprofit coverage in the Austin area.",
    states: "Texas (Austin area)",
    website: "https://www.senderohealth.com",
    keyFeatures: [
      "Only 4-star marketplace plan in Texas",
      "Nonprofit coverage",
      "Silver CSR at 73%, 87%, 94% actuarial value",
      "Low/zero deductible Silver options for 2026"
    ],
    plans: [
      { name: "Silver CSR 94%", tier: "Silver", bestFor: "100-150% FPL, lowest out-of-pocket" },
      { name: "Silver CSR 87%", tier: "Silver", bestFor: "150-200% FPL" },
      { name: "Silver CSR 73%", tier: "Silver", bestFor: "200-250% FPL" }
    ],
    lowIncomeOptions: true
  },

  // MEDICARE ADVANTAGE STARTUPS
  {
    id: "devoted",
    name: "Devoted Health",
    category: "medicare",
    description: "Medicare Advantage startup in 29 states with ~210,000 members and average 4.19-star rating.",
    members: "~210,000",
    states: "29 states",
    website: "https://www.devoted.com",
    keyFeatures: [
      "92% of plans at $0 premium",
      "Food & Home Cards for chronically ill",
      "Up to $400 OTC allowance",
      "Apple Watch rewards program",
      "4.19 average star rating"
    ],
    lowIncomeOptions: true
  },
  {
    id: "clover",
    name: "Clover Health",
    category: "medicare",
    description: "Tech-forward Medicare Advantage insurer serving 100,000+ members across 5 states with AI-powered clinical support.",
    members: "100,000+",
    states: "New Jersey, Georgia, South Carolina, Texas",
    website: "https://www.cloverhealth.com",
    keyFeatures: [
      "79% of plans at $0 premium",
      "Clover Assistant AI for physician clinical decisions",
      "95% of membership in PPO plans",
      "Wide network flexibility"
    ],
    lowIncomeOptions: true
  },
  {
    id: "alignment",
    name: "Alignment Healthcare",
    category: "medicare",
    description: "Medicare Advantage insurer with 100% of members in 4+ star plans for two consecutive years.",
    states: "Arizona, California, Nevada, North Carolina, Texas",
    website: "https://www.alignmenthealth.com",
    keyFeatures: [
      "100% of members in 4+ star plans",
      "Heart & Diabetes Care HMO C-SNP",
      "$0 premium plans available",
      "$0 PCP and specialist copays"
    ],
    plans: [
      { name: "Heart & Diabetes Care HMO C-SNP", tier: "Medicare", premium: "$0", copays: "$0 PCP/specialist" }
    ],
    lowIncomeOptions: true
  },

  // DUAL-ELIGIBLE SPECIALISTS
  {
    id: "humana-dsnp",
    name: "Humana D-SNP Plans",
    category: "dual-eligible",
    description: "Dual Special Needs Plans for individuals qualifying for both Medicare and Medicaid, available in all 50 states.",
    states: "All 50 states",
    website: "https://www.humana.com",
    keyFeatures: [
      "$0 premiums",
      "Healthy Options Allowance cards",
      "Groceries, rent, and utilities coverage",
      "Comprehensive dental, vision, hearing"
    ],
    lowIncomeOptions: true
  },
  {
    id: "kaiser-dual",
    name: "Kaiser Permanente Dual Complete",
    category: "dual-eligible",
    description: "Integrated dual-eligible plans serving 192,000+ members in California with comprehensive coverage.",
    members: "192,000+",
    states: "California",
    website: "https://www.kp.org",
    keyFeatures: [
      "$0 drug copays through catastrophic coverage",
      "Integrated care coordination",
      "Full Kaiser network access"
    ],
    lowIncomeOptions: true
  },
  {
    id: "upmc-dsnp",
    name: "UPMC for Life D-SNP",
    category: "dual-eligible",
    description: "Pennsylvania dual-eligible plan with Flex Spend Cards and comprehensive prescription coverage.",
    states: "Pennsylvania",
    website: "https://www.upmchealthplan.com",
    keyFeatures: [
      "Flex Spend Cards for OTC, fitness, dental",
      "Home safety equipment coverage",
      "$0 copays for Tier 1 and Tier 2 prescriptions"
    ],
    lowIncomeOptions: true
  },

  // ADDITIONAL BCBS PLANS
  {
    id: "bcbs-illinois",
    name: "Blue Cross Blue Shield of Illinois",
    category: "bcbs",
    description: "Major BCBS licensee serving Illinois with comprehensive marketplace and employer coverage.",
    states: "Illinois",
    website: "https://www.bcbsil.com",
    keyFeatures: [
      "Extensive statewide network",
      "BlueCard nationwide access",
      "Multiple plan options"
    ],
    lowIncomeOptions: true
  },
  {
    id: "bcbs-alabama",
    name: "Blue Cross Blue Shield of Alabama",
    category: "bcbs",
    description: "Alabama's dominant health insurer providing coverage statewide.",
    states: "Alabama",
    website: "https://www.bcbsal.org",
    keyFeatures: [
      "Largest insurer in Alabama",
      "BlueCard nationwide access",
      "Multiple plan types"
    ],
    lowIncomeOptions: true
  },
  {
    id: "bcbs-arizona",
    name: "Blue Cross Blue Shield of Arizona",
    category: "bcbs",
    description: "Arizona BCBS licensee with comprehensive marketplace coverage.",
    states: "Arizona",
    website: "https://www.azblue.com",
    keyFeatures: [
      "Statewide coverage",
      "BlueCard nationwide access",
      "Bronze through Gold options"
    ],
    lowIncomeOptions: true
  },
  {
    id: "bcbs-georgia",
    name: "Blue Cross Blue Shield of Georgia (Anthem)",
    category: "bcbs",
    description: "Georgia BCBS coverage through Anthem/Elevance Health.",
    states: "Georgia",
    website: "https://www.anthem.com/ga",
    keyFeatures: [
      "Anthem BCBS coverage",
      "BlueCard nationwide access",
      "Medicare Advantage options"
    ],
    lowIncomeOptions: true
  },
  {
    id: "bcbs-tennessee",
    name: "BlueCross BlueShield of Tennessee",
    category: "bcbs",
    description: "Tennessee's BCBS licensee providing statewide coverage.",
    states: "Tennessee",
    website: "https://www.bcbst.com",
    keyFeatures: [
      "Statewide network",
      "BlueCard nationwide access",
      "Multiple plan options"
    ],
    lowIncomeOptions: true
  },
  {
    id: "bcbs-kansas",
    name: "Blue Cross Blue Shield of Kansas",
    category: "bcbs",
    description: "Kansas BCBS licensee with comprehensive coverage options.",
    states: "Kansas",
    website: "https://www.bcbsks.com",
    keyFeatures: [
      "Statewide coverage",
      "BlueCard nationwide access",
      "Marketplace plans available"
    ],
    lowIncomeOptions: true
  },
  {
    id: "bcbs-louisiana",
    name: "Blue Cross Blue Shield of Louisiana",
    category: "bcbs",
    description: "Louisiana's BCBS licensee providing comprehensive health coverage.",
    states: "Louisiana",
    website: "https://www.bcbsla.com",
    keyFeatures: [
      "Statewide network",
      "BlueCard nationwide access",
      "Multiple plan types"
    ],
    lowIncomeOptions: true
  },
  {
    id: "bcbs-massachusetts",
    name: "Blue Cross Blue Shield of Massachusetts",
    category: "bcbs",
    description: "Massachusetts BCBS licensee with extensive network and innovative programs.",
    states: "Massachusetts",
    website: "https://www.bluecrossma.org",
    keyFeatures: [
      "Extensive provider network",
      "BlueCard nationwide access",
      "Innovative care programs"
    ],
    lowIncomeOptions: true
  },
  {
    id: "bcbs-newjersey",
    name: "Horizon Blue Cross Blue Shield of New Jersey",
    category: "bcbs",
    description: "New Jersey's BCBS licensee providing comprehensive statewide coverage.",
    states: "New Jersey",
    website: "https://www.horizonblue.com",
    keyFeatures: [
      "Largest insurer in New Jersey",
      "Extensive provider network",
      "BlueCard nationwide access"
    ],
    lowIncomeOptions: true
  },
  {
    id: "bcbs-minnesota",
    name: "Blue Cross Blue Shield of Minnesota",
    category: "bcbs",
    description: "Minnesota's BCBS licensee with comprehensive coverage options.",
    states: "Minnesota",
    website: "https://www.bluecrossmn.com",
    keyFeatures: [
      "Statewide coverage",
      "BlueCard nationwide access",
      "Medicare and individual options"
    ],
    lowIncomeOptions: true
  },

  // ADDITIONAL REGIONAL/STATE MEDICAID
  {
    id: "wellcare",
    name: "WellCare (Centene)",
    category: "medicaid",
    description: "Major Medicaid and Medicare insurer now part of Centene, serving millions across multiple states.",
    states: "Multiple states",
    website: "https://www.wellcare.com",
    keyFeatures: [
      "$0 premium Medicaid options",
      "Medicare Advantage plans",
      "Wellness rewards programs"
    ],
    lowIncomeOptions: true
  },
  {
    id: "healthfirst",
    name: "Healthfirst",
    category: "regional",
    description: "New York-based nonprofit insurer serving 1.8+ million members across New York City and Long Island.",
    members: "1.8+ million",
    states: "New York (NYC and Long Island)",
    website: "https://www.healthfirst.org",
    keyFeatures: [
      "Nonprofit insurer",
      "Medicaid and marketplace options",
      "Strong local network"
    ],
    lowIncomeOptions: true
  },
  {
    id: "emblemhealth",
    name: "EmblemHealth",
    category: "regional",
    description: "New York-based nonprofit serving members through HIP and GHI plans.",
    states: "New York",
    website: "https://www.emblemhealth.com",
    keyFeatures: [
      "HIP and GHI networks",
      "Nonprofit structure",
      "Comprehensive coverage options"
    ],
    lowIncomeOptions: true
  },
  {
    id: "mhpny",
    name: "MetroPlus Health Plan",
    category: "regional",
    description: "New York City's public health plan serving over 700,000 members.",
    members: "700,000+",
    states: "New York City",
    website: "https://www.metroplus.org",
    keyFeatures: [
      "NYC public health plan",
      "Medicaid and Essential Plan coverage",
      "Extensive city hospital network"
    ],
    lowIncomeOptions: true
  },
  {
    id: "medical-mutual",
    name: "Medical Mutual of Ohio",
    category: "regional",
    description: "Ohio's oldest and largest health insurer with comprehensive individual and group coverage.",
    states: "Ohio",
    website: "https://www.medmutual.com",
    keyFeatures: [
      "Largest health insurer in Ohio",
      "Multiple plan types",
      "Extensive Ohio network"
    ],
    lowIncomeOptions: true
  },
  {
    id: "geisinger",
    name: "Geisinger Health Plan",
    category: "regional",
    description: "Pennsylvania-based integrated health system offering innovative care models.",
    states: "Pennsylvania",
    website: "https://www.geisinger.org",
    keyFeatures: [
      "Integrated health system",
      "Innovative care programs",
      "Medicare and marketplace options"
    ],
    lowIncomeOptions: true
  },
  {
    id: "community-health-choice",
    name: "Community Health Choice",
    category: "regional",
    description: "Houston-area nonprofit offering Medicaid, CHIP, and marketplace plans.",
    states: "Texas (Houston area)",
    website: "https://www.communityhealthchoice.org",
    keyFeatures: [
      "Nonprofit coverage",
      "Medicaid and CHIP options",
      "Marketplace plans"
    ],
    lowIncomeOptions: true
  },
  {
    id: "caloptima",
    name: "CalOptima",
    category: "medicaid",
    description: "Orange County, California's Medi-Cal health plan serving over 900,000 members.",
    members: "900,000+",
    states: "California (Orange County)",
    website: "https://www.caloptima.org",
    keyFeatures: [
      "$0 Medi-Cal coverage",
      "Comprehensive benefits",
      "Large Orange County network"
    ],
    lowIncomeOptions: true
  },
  {
    id: "partnership-healthplan",
    name: "Partnership HealthPlan of California",
    category: "medicaid",
    description: "Northern California Medi-Cal managed care plan serving 14 counties.",
    states: "California (14 Northern counties)",
    website: "https://www.partnershiphp.org",
    keyFeatures: [
      "$0 Medi-Cal coverage",
      "14 county service area",
      "Community-based care"
    ],
    lowIncomeOptions: true
  }
];

export const categories = [
  { id: 'all', name: 'All Providers' },
  { id: 'medicaid', name: 'Medicaid Plans' },
  { id: 'marketplace', name: 'Marketplace (ACA)' },
  { id: 'medicare', name: 'Medicare Advantage' },
  { id: 'bcbs', name: 'Blue Cross Blue Shield' },
  { id: 'national', name: 'National Insurers' },
  { id: 'regional', name: 'Regional Plans' },
  { id: 'dual-eligible', name: 'Dual-Eligible (Medicare + Medicaid)' }
];

export const costSharingReference = {
  acaMetalTiers: [
    { tier: 'Bronze', actuarialValue: '60%', medianDeductible: '~$7,069', oopMax: '$9,450', bestFor: 'Healthy, minimal care needs' },
    { tier: 'Silver', actuarialValue: '70%', medianDeductible: '~$4,928', oopMax: '$9,450', bestFor: 'CSR-eligible, balanced needs' },
    { tier: 'Gold', actuarialValue: '80%', medianDeductible: '~$1,434', oopMax: '$9,450', bestFor: 'Frequent care users' },
    { tier: 'Platinum', actuarialValue: '90%', medianDeductible: 'Lowest', oopMax: '$9,450', bestFor: 'Very frequent care (limited availability)' },
    { tier: 'Catastrophic', actuarialValue: '<60%', medianDeductible: 'Very high', oopMax: '$9,450', bestFor: 'Under 30 or hardship exemption' }
  ],
  medicaidTypical: {
    premium: '$0',
    primaryCare: '$0',
    specialist: '$0',
    emergency: '$0',
    prescriptions: '$0-$4 (state-dependent)',
    hospital: '$0'
  },
  medicareAdvantageCommon: {
    premium: '$0-$50/month (majority at $0)',
    partDDrugCap: '$2,000/year (2025)',
    pcpVisits: '$0 copay (most plans)',
    specialistVisits: '$0-$50 copay',
    extras: 'Dental, vision, hearing, fitness, OTC allowances standard'
  }
};
