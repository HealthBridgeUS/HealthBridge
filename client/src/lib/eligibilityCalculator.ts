// 2025 Federal Poverty Level Guidelines (effective January 2025)
// Source: HHS Poverty Guidelines, Federal Register Jan 2025

// 48 Contiguous States & D.C.
export const FPL_2025_CONTIGUOUS = {
  1: 15650,
  2: 21150,
  3: 26650,
  4: 32150,
  5: 37650,
  6: 43150,
  7: 48650,
  8: 54150,
};
const FPL_INCREMENT_CONTIGUOUS = 5500;

// Alaska (higher cost of living)
export const FPL_2025_ALASKA = {
  1: 19550,
  2: 26430,
  3: 33310,
  4: 40190,
  5: 47070,
  6: 53950,
  7: 60830,
  8: 67710,
};
const FPL_INCREMENT_ALASKA = 6880;

// Hawaii (higher cost of living)
export const FPL_2025_HAWAII = {
  1: 17990,
  2: 24320,
  3: 30650,
  4: 36980,
  5: 43310,
  6: 49640,
  7: 55970,
  8: 62300,
};
const FPL_INCREMENT_HAWAII = 6330;

// Calculate FPL for a given household size and state
export function getFPL(householdSize: number, state: string): number {
  let fplTable: Record<number, number>;
  let increment: number;

  if (state === 'AK') {
    fplTable = FPL_2025_ALASKA;
    increment = FPL_INCREMENT_ALASKA;
  } else if (state === 'HI') {
    fplTable = FPL_2025_HAWAII;
    increment = FPL_INCREMENT_HAWAII;
  } else {
    fplTable = FPL_2025_CONTIGUOUS;
    increment = FPL_INCREMENT_CONTIGUOUS;
  }

  if (householdSize <= 8) {
    return fplTable[householdSize as keyof typeof fplTable];
  }
  return fplTable[8] + (householdSize - 8) * increment;
}

// Calculate FPL percentage
export function calculateFPLPercentage(income: number, householdSize: number, state: string): number {
  const fpl = getFPL(householdSize, state);
  return Math.round((income / fpl) * 100);
}

// Comprehensive 50-state + DC eligibility configurations
// Based on 2025 U.S. Health Coverage Eligibility Reference by State
export interface StateConfig {
  name: string;
  abbreviation: string;
  medicaidExpansion: boolean;
  medicaidAdultLimit: number; // % FPL for adults 19-64
  medicaidChildLimit: number; // % FPL for children (primary limit)
  chipLimit: number; // % FPL for CHIP (children)
  pregnancyLimit: number; // % FPL for pregnant women (Medicaid)
  pregnancyChipLimit?: number; // % FPL for CHIP coverage of pregnancy
  parentLimit: number; // % FPL for parents/caretakers (pre-expansion or current)
  postpartumMonths: number; // Months of postpartum coverage (2, 6, or 12)
  hasBasicHealthProgram: boolean;
  basicHealthProgramLimit?: number; // % FPL if BHP exists
  hasEssentialPlan?: boolean;
  essentialPlanLimit?: number;
  enrollmentSite: string;
  marketplaceType: 'state' | 'federal' | 'partnership';
  coversUndocumentedChildren: boolean;
  undocumentedChildLimit?: number;
  coversUndocumentedPregnant: boolean;
  undocumentedPregnantLimit?: number;
  coversUndocumentedAdults: boolean;
  undocumentedAdultLimit?: number;
  stateSubsidies: boolean;
  stateSubsidyDescription?: string;
  programs: {
    medicaid: string;
    chip: string;
    marketplace?: string;
  };
  specialNotes?: string[];
}

export const STATE_CONFIGS: Record<string, StateConfig> = {
  AL: {
    name: "Alabama",
    abbreviation: "AL",
    medicaidExpansion: false,
    medicaidAdultLimit: 13,
    medicaidChildLimit: 141,
    chipLimit: 312,
    pregnancyLimit: 141,
    parentLimit: 13,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Alabama Medicaid", chip: "ALL Kids" }
  },
  AK: {
    name: "Alaska",
    abbreviation: "AK",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 203,
    chipLimit: 203,
    pregnancyLimit: 200,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "DenaliCare", chip: "DenaliCare" },
    specialNotes: ["Alaska has higher FPL thresholds due to cost of living"]
  },
  AZ: {
    name: "Arizona",
    abbreviation: "AZ",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 147,
    chipLimit: 200,
    pregnancyLimit: 156,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 156,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "AHCCCS", chip: "KidsCare" },
    specialNotes: ["Babies Arizona program covers prenatal care regardless of immigration status"]
  },
  AR: {
    name: "Arkansas",
    abbreviation: "AR",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 142,
    chipLimit: 211,
    pregnancyLimit: 209,
    parentLimit: 138,
    postpartumMonths: 2,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "ARHOME", chip: "ARKids" },
    specialNotes: ["Arkansas is the only state without 12-month postpartum coverage as of 2025"]
  },
  CA: {
    name: "California",
    abbreviation: "CA",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 261,
    chipLimit: 317,
    pregnancyLimit: 213,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "coveredca.com",
    marketplaceType: "state",
    coversUndocumentedChildren: true,
    undocumentedChildLimit: 317,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 213,
    coversUndocumentedAdults: true,
    undocumentedAdultLimit: 138,
    stateSubsidies: true,
    stateSubsidyDescription: "California offers additional state subsidies for certain income levels",
    programs: { medicaid: "Medi-Cal", chip: "Medi-Cal", marketplace: "Covered California" },
    specialNotes: ["California covers all residents regardless of immigration status up to income limits"]
  },
  CO: {
    name: "Colorado",
    abbreviation: "CO",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 142,
    chipLimit: 260,
    pregnancyLimit: 195,
    pregnancyChipLimit: 260,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "connectforhealthco.com",
    marketplaceType: "state",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: true,
    stateSubsidyDescription: "OmniSalud program offers plans to uninsured people regardless of immigration status with state subsidies up to 300% FPL",
    programs: { medicaid: "Health First Colorado", chip: "CHP+" },
    specialNotes: ["Colorado's OmniSalud program allows undocumented residents to purchase insurance with state subsidies"]
  },
  CT: {
    name: "Connecticut",
    abbreviation: "CT",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 196,
    chipLimit: 323,
    pregnancyLimit: 258,
    parentLimit: 155,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "accesshealthct.com",
    marketplaceType: "state",
    coversUndocumentedChildren: true,
    undocumentedChildLimit: 323,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 258,
    coversUndocumentedAdults: false,
    stateSubsidies: true,
    stateSubsidyDescription: "Covered Connecticut provides free Silver plan coverage for families up to 175% FPL",
    programs: { medicaid: "HUSKY Health", chip: "HUSKY B" },
    specialNotes: ["Connecticut covers undocumented children up to age 15 as of 2025"]
  },
  DE: {
    name: "Delaware",
    abbreviation: "DE",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 142,
    chipLimit: 212,
    pregnancyLimit: 212,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Diamond State Health Plan", chip: "Delaware Healthy Children" }
  },
  DC: {
    name: "District of Columbia",
    abbreviation: "DC",
    medicaidExpansion: true,
    medicaidAdultLimit: 215,
    medicaidChildLimit: 319,
    chipLimit: 319,
    pregnancyLimit: 319,
    parentLimit: 215,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "dchealthlink.com",
    marketplaceType: "state",
    coversUndocumentedChildren: true,
    undocumentedChildLimit: 319,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 319,
    coversUndocumentedAdults: true,
    undocumentedAdultLimit: 215,
    stateSubsidies: false,
    programs: { medicaid: "DC Medicaid", chip: "DC Healthy Families" },
    specialNotes: ["D.C. has the highest Medicaid income limits in the nation (215% FPL for adults)"]
  },
  FL: {
    name: "Florida",
    abbreviation: "FL",
    medicaidExpansion: false,
    medicaidAdultLimit: 28,
    medicaidChildLimit: 206,
    chipLimit: 210,
    pregnancyLimit: 191,
    parentLimit: 28,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Florida Medicaid", chip: "Florida KidCare" },
    specialNotes: ["Florida has not expanded Medicaid - coverage gap exists for adults 28-100% FPL"]
  },
  GA: {
    name: "Georgia",
    abbreviation: "GA",
    medicaidExpansion: false,
    medicaidAdultLimit: 35,
    medicaidChildLimit: 133,
    chipLimit: 247,
    pregnancyLimit: 220,
    parentLimit: 35,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 220,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Georgia Medicaid", chip: "PeachCare for Kids" },
    specialNotes: ["Georgia's Pathways program requires work for coverage if above poverty level"]
  },
  HI: {
    name: "Hawaii",
    abbreviation: "HI",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 308,
    chipLimit: 308,
    pregnancyLimit: 191,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Med-QUEST", chip: "Keiki Care" },
    specialNotes: ["Hawaii has higher FPL thresholds and employer mandate (Prepaid Health Care Act)"]
  },
  ID: {
    name: "Idaho",
    abbreviation: "ID",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 142,
    chipLimit: 185,
    pregnancyLimit: 133,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "yourhealthidaho.org",
    marketplaceType: "state",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Idaho Medicaid", chip: "CHIP" }
  },
  IL: {
    name: "Illinois",
    abbreviation: "IL",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 142,
    chipLimit: 318,
    pregnancyLimit: 208,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: true,
    undocumentedChildLimit: 318,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 213,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Illinois Medicaid", chip: "All Kids" },
    specialNotes: ["Illinois covers undocumented children, pregnant women, and seniors 65+ via state programs"]
  },
  IN: {
    name: "Indiana",
    abbreviation: "IN",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 158,
    chipLimit: 250,
    pregnancyLimit: 208,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Healthy Indiana Plan (HIP)", chip: "Hoosier Healthwise" },
    specialNotes: ["Indiana's HIP requires small monthly contributions to health account"]
  },
  IA: {
    name: "Iowa",
    abbreviation: "IA",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 167,
    chipLimit: 302,
    pregnancyLimit: 375,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Iowa Medicaid", chip: "hawk-i" },
    specialNotes: ["Iowa has one of the highest pregnancy coverage limits (375% FPL)"]
  },
  KS: {
    name: "Kansas",
    abbreviation: "KS",
    medicaidExpansion: false,
    medicaidAdultLimit: 33,
    medicaidChildLimit: 166,
    chipLimit: 250,
    pregnancyLimit: 166,
    parentLimit: 33,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "KanCare", chip: "KanCare" },
    specialNotes: ["Kansas has not expanded Medicaid - coverage gap exists"]
  },
  KY: {
    name: "Kentucky",
    abbreviation: "KY",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 213,
    chipLimit: 213,
    pregnancyLimit: 195,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "kynect.ky.gov",
    marketplaceType: "state",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Kentucky Medicaid", chip: "KCHIP" }
  },
  LA: {
    name: "Louisiana",
    abbreviation: "LA",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 212,
    chipLimit: 250,
    pregnancyLimit: 212,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 212,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Louisiana Medicaid", chip: "LaCHIP" },
    specialNotes: ["Louisiana covers prenatal care for undocumented women via CHIP unborn child option"]
  },
  ME: {
    name: "Maine",
    abbreviation: "ME",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 191,
    chipLimit: 208,
    pregnancyLimit: 209,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "coverme.gov",
    marketplaceType: "state",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "MaineCare", chip: "MaineCare" }
  },
  MD: {
    name: "Maryland",
    abbreviation: "MD",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 317,
    chipLimit: 322,
    pregnancyLimit: 259,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "marylandhealthconnection.gov",
    marketplaceType: "state",
    coversUndocumentedChildren: true,
    undocumentedChildLimit: 322,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 259,
    coversUndocumentedAdults: false,
    stateSubsidies: true,
    stateSubsidyDescription: "Young Adult Subsidy for ages 18-34, and pregnancy premium assistance",
    programs: { medicaid: "Maryland Health Connection", chip: "Maryland CHIP" }
  },
  MA: {
    name: "Massachusetts",
    abbreviation: "MA",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 150,
    chipLimit: 300,
    pregnancyLimit: 200,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    hasEssentialPlan: true,
    essentialPlanLimit: 300,
    enrollmentSite: "mahealthconnector.org",
    marketplaceType: "state",
    coversUndocumentedChildren: true,
    undocumentedChildLimit: 300,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 200,
    coversUndocumentedAdults: false,
    stateSubsidies: true,
    stateSubsidyDescription: "ConnectorCare provides enhanced subsidies up to 300% FPL",
    programs: { medicaid: "MassHealth", chip: "MassHealth Family Assistance" },
    specialNotes: ["Massachusetts has ConnectorCare with very low premiums up to 300% FPL"]
  },
  MI: {
    name: "Michigan",
    abbreviation: "MI",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 212,
    chipLimit: 212,
    pregnancyLimit: 195,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Healthy Michigan Plan", chip: "MIChild" }
  },
  MN: {
    name: "Minnesota",
    abbreviation: "MN",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 275,
    chipLimit: 283,
    pregnancyLimit: 278,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: true,
    basicHealthProgramLimit: 200,
    enrollmentSite: "mnsure.org",
    marketplaceType: "state",
    coversUndocumentedChildren: true,
    undocumentedChildLimit: 275,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Medical Assistance", chip: "MinnesotaCare" },
    specialNotes: ["Minnesota has MinnesotaCare Basic Health Program covering 138-200% FPL"]
  },
  MS: {
    name: "Mississippi",
    abbreviation: "MS",
    medicaidExpansion: false,
    medicaidAdultLimit: 19,
    medicaidChildLimit: 194,
    chipLimit: 209,
    pregnancyLimit: 194,
    parentLimit: 19,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Mississippi Medicaid", chip: "CHIP" },
    specialNotes: ["Mississippi has not expanded Medicaid - one of the largest coverage gaps"]
  },
  MO: {
    name: "Missouri",
    abbreviation: "MO",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 150,
    chipLimit: 300,
    pregnancyLimit: 196,
    pregnancyChipLimit: 300,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 300,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "MO HealthNet", chip: "MO HealthNet for Kids" },
    specialNotes: ["Show-Me Healthy Babies covers prenatal care regardless of immigration status"]
  },
  MT: {
    name: "Montana",
    abbreviation: "MT",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 143,
    chipLimit: 261,
    pregnancyLimit: 157,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Montana Medicaid", chip: "Healthy Montana Kids" }
  },
  NE: {
    name: "Nebraska",
    abbreviation: "NE",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 213,
    chipLimit: 213,
    pregnancyLimit: 194,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Nebraska Medicaid", chip: "Kids Connection" }
  },
  NV: {
    name: "Nevada",
    abbreviation: "NV",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 200,
    chipLimit: 200,
    pregnancyLimit: 165,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "nevadahealthlink.com",
    marketplaceType: "state",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Nevada Medicaid", chip: "Nevada Check Up" }
  },
  NH: {
    name: "New Hampshire",
    abbreviation: "NH",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 196,
    chipLimit: 318,
    pregnancyLimit: 196,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "NH Medicaid", chip: "Healthy Kids" }
  },
  NJ: {
    name: "New Jersey",
    abbreviation: "NJ",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 350,
    chipLimit: 350,
    pregnancyLimit: 194,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "getcovered.nj.gov",
    marketplaceType: "state",
    coversUndocumentedChildren: true,
    undocumentedChildLimit: 350,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 194,
    coversUndocumentedAdults: false,
    stateSubsidies: true,
    stateSubsidyDescription: "State provides subsidies for 200-400% FPL to reduce premiums",
    programs: { medicaid: "NJ FamilyCare", chip: "NJ FamilyCare" },
    specialNotes: ["New Jersey covers all children up to 350% FPL regardless of immigration status"]
  },
  NM: {
    name: "New Mexico",
    abbreviation: "NM",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 300,
    chipLimit: 300,
    pregnancyLimit: 250,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: true,
    basicHealthProgramLimit: 200,
    enrollmentSite: "bewellnm.com",
    marketplaceType: "state",
    coversUndocumentedChildren: true,
    undocumentedChildLimit: 300,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 250,
    coversUndocumentedAdults: true,
    undocumentedAdultLimit: 138,
    stateSubsidies: true,
    stateSubsidyDescription: "Health Care Affordability Fund provides additional subsidies for 200-400% FPL",
    programs: { medicaid: "New Mexico Medicaid", chip: "New Mexico Medicaid" },
    specialNotes: ["New Mexico covers undocumented immigrants up to 138% FPL via state funds"]
  },
  NY: {
    name: "New York",
    abbreviation: "NY",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 218,
    chipLimit: 400,
    pregnancyLimit: 218,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: true,
    hasEssentialPlan: true,
    essentialPlanLimit: 250,
    enrollmentSite: "nystateofhealth.ny.gov",
    marketplaceType: "state",
    coversUndocumentedChildren: true,
    undocumentedChildLimit: 400,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 233,
    coversUndocumentedAdults: false,
    stateSubsidies: true,
    stateSubsidyDescription: "Essential Plan provides zero-premium coverage up to 250% FPL",
    programs: { medicaid: "Medicaid", chip: "Child Health Plus", marketplace: "Essential Plan" },
    specialNotes: ["New York's Essential Plan covers 138-250% FPL with $0-15/month premiums", "CHIP covers children up to 400% FPL - highest in nation"]
  },
  NC: {
    name: "North Carolina",
    abbreviation: "NC",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 211,
    chipLimit: 211,
    pregnancyLimit: 196,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "NC Medicaid", chip: "NC Health Choice" },
    specialNotes: ["North Carolina expanded Medicaid in December 2023"]
  },
  ND: {
    name: "North Dakota",
    abbreviation: "ND",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 170,
    chipLimit: 170,
    pregnancyLimit: 170,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "ND Medicaid", chip: "Healthy Steps" }
  },
  OH: {
    name: "Ohio",
    abbreviation: "OH",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 206,
    chipLimit: 206,
    pregnancyLimit: 200,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Ohio Medicaid", chip: "Healthy Start" }
  },
  OK: {
    name: "Oklahoma",
    abbreviation: "OK",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 205,
    chipLimit: 205,
    pregnancyLimit: 205,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 205,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "SoonerCare", chip: "SoonerCare" },
    specialNotes: ["Oklahoma covers prenatal care for undocumented women via CHIP unborn child option"]
  },
  OR: {
    name: "Oregon",
    abbreviation: "OR",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 185,
    chipLimit: 300,
    pregnancyLimit: 185,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: true,
    undocumentedChildLimit: 300,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 185,
    coversUndocumentedAdults: true,
    undocumentedAdultLimit: 138,
    stateSubsidies: false,
    programs: { medicaid: "Oregon Health Plan", chip: "Oregon Health Plan" },
    specialNotes: ["Oregon's Cover All People program covers all low-income adults regardless of status"]
  },
  PA: {
    name: "Pennsylvania",
    abbreviation: "PA",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 157,
    chipLimit: 314,
    pregnancyLimit: 215,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "pennie.com",
    marketplaceType: "state",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Pennsylvania Medicaid", chip: "CHIP" }
  },
  RI: {
    name: "Rhode Island",
    abbreviation: "RI",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 261,
    chipLimit: 261,
    pregnancyLimit: 190,
    pregnancyChipLimit: 253,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthsourceri.com",
    marketplaceType: "state",
    coversUndocumentedChildren: true,
    undocumentedChildLimit: 250,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 253,
    coversUndocumentedAdults: false,
    stateSubsidies: true,
    stateSubsidyDescription: "Premium assistance for 138-250% FPL and young adults 19-25",
    programs: { medicaid: "RIte Care", chip: "RIte Care" }
  },
  SC: {
    name: "South Carolina",
    abbreviation: "SC",
    medicaidExpansion: false,
    medicaidAdultLimit: 62,
    medicaidChildLimit: 206,
    chipLimit: 208,
    pregnancyLimit: 194,
    parentLimit: 62,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "SC Healthy Connections", chip: "Partners for Healthy Children" },
    specialNotes: ["South Carolina has not expanded Medicaid"]
  },
  SD: {
    name: "South Dakota",
    abbreviation: "SD",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 182,
    chipLimit: 204,
    pregnancyLimit: 133,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "SD Medicaid", chip: "CHIP" },
    specialNotes: ["South Dakota expanded Medicaid in 2023 after voter initiative"]
  },
  TN: {
    name: "Tennessee",
    abbreviation: "TN",
    medicaidExpansion: false,
    medicaidAdultLimit: 95,
    medicaidChildLimit: 195,
    chipLimit: 250,
    pregnancyLimit: 195,
    parentLimit: 95,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "TennCare", chip: "CoverKids" },
    specialNotes: ["Tennessee has not expanded Medicaid despite waiver discussions"]
  },
  TX: {
    name: "Texas",
    abbreviation: "TX",
    medicaidExpansion: false,
    medicaidAdultLimit: 12,
    medicaidChildLimit: 138,
    chipLimit: 198,
    pregnancyLimit: 198,
    parentLimit: 12,
    postpartumMonths: 6,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 198,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Texas Medicaid", chip: "CHIP" },
    specialNotes: ["Texas has not expanded Medicaid - largest coverage gap in the nation", "Texas only provides 6 months postpartum coverage"]
  },
  UT: {
    name: "Utah",
    abbreviation: "UT",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 139,
    chipLimit: 200,
    pregnancyLimit: 139,
    pregnancyChipLimit: 200,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 200,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Utah Medicaid", chip: "CHIP" },
    specialNotes: ["Utah covers prenatal care for undocumented women via CHIP"]
  },
  VT: {
    name: "Vermont",
    abbreviation: "VT",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 312,
    chipLimit: 312,
    pregnancyLimit: 208,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthconnect.vermont.gov",
    marketplaceType: "state",
    coversUndocumentedChildren: true,
    undocumentedChildLimit: 317,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 213,
    coversUndocumentedAdults: false,
    stateSubsidies: true,
    stateSubsidyDescription: "Vermont provides additional subsidies for 0-300% FPL on top of federal subsidies",
    programs: { medicaid: "Dr. Dynasaur", chip: "Dr. Dynasaur" }
  },
  VA: {
    name: "Virginia",
    abbreviation: "VA",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 143,
    chipLimit: 200,
    pregnancyLimit: 143,
    pregnancyChipLimit: 200,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "virginia.gov/marketplace",
    marketplaceType: "state",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 205,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Virginia Medicaid", chip: "FAMIS" },
    specialNotes: ["Virginia covers prenatal care for undocumented women via FAMIS MOMS"]
  },
  WA: {
    name: "Washington",
    abbreviation: "WA",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 210,
    chipLimit: 317,
    pregnancyLimit: 193,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "wahealthplanfinder.org",
    marketplaceType: "state",
    coversUndocumentedChildren: true,
    undocumentedChildLimit: 317,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 193,
    coversUndocumentedAdults: true,
    undocumentedAdultLimit: 138,
    stateSubsidies: true,
    stateSubsidyDescription: "Cascade Care Savings provides additional subsidies up to 250% FPL",
    programs: { medicaid: "Apple Health", chip: "Apple Health for Kids" },
    specialNotes: ["Washington covers all low-income residents regardless of immigration status via Apple Health"]
  },
  WV: {
    name: "West Virginia",
    abbreviation: "WV",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    medicaidChildLimit: 158,
    chipLimit: 300,
    pregnancyLimit: 185,
    pregnancyChipLimit: 300,
    parentLimit: 138,
    postpartumMonths: 12,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "WV Medicaid", chip: "WV CHIP" }
  },
  WI: {
    name: "Wisconsin",
    abbreviation: "WI",
    medicaidExpansion: false,
    medicaidAdultLimit: 100,
    medicaidChildLimit: 301,
    chipLimit: 301,
    pregnancyLimit: 301,
    parentLimit: 100,
    postpartumMonths: 3,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: true,
    undocumentedPregnantLimit: 306,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "BadgerCare Plus", chip: "BadgerCare Plus" },
    specialNotes: ["Wisconsin covers adults to 100% FPL - no coverage gap but forgoing federal expansion funding", "Wisconsin only provides 3 months postpartum coverage (extending to 12 months in 2024)"]
  },
  WY: {
    name: "Wyoming",
    abbreviation: "WY",
    medicaidExpansion: false,
    medicaidAdultLimit: 45,
    medicaidChildLimit: 200,
    chipLimit: 200,
    pregnancyLimit: 154,
    parentLimit: 45,
    postpartumMonths: 2,
    hasBasicHealthProgram: false,
    enrollmentSite: "healthcare.gov",
    marketplaceType: "federal",
    coversUndocumentedChildren: false,
    coversUndocumentedPregnant: false,
    coversUndocumentedAdults: false,
    stateSubsidies: false,
    programs: { medicaid: "Wyoming Medicaid", chip: "Kid Care CHIP" },
    specialNotes: ["Wyoming has not expanded Medicaid and provides only 60 days postpartum coverage"]
  }
};

export interface EligibilityInput {
  income: number;
  householdSize: number;
  state: string;
  age: number;
  isPregnant?: boolean;
  hasDisability?: boolean;
  isUndocumented?: boolean;
  recentlyLostInsurance?: boolean;
}

export interface EligibilityResult {
  eligible: boolean;
  programs: ProgramRecommendation[];
  fplPercentage: number;
  stateConfig: StateConfig;
  primaryMessage: string;
  explanation: string;
  coverageGap: boolean;
  nextSteps: string[];
  enrollmentUrl: string;
  specialNotes: string[];
}

export interface ProgramRecommendation {
  name: string;
  type: 'medicaid' | 'chip' | 'marketplace' | 'essential_plan' | 'basic_health' | 'emergency' | 'state_program';
  eligible: boolean;
  description: string;
  estimatedCost: string;
  benefits: string[];
}

export function calculateEligibility(input: EligibilityInput): EligibilityResult {
  const { income, householdSize, state, age, isPregnant, hasDisability, isUndocumented } = input;
  const stateConfig = STATE_CONFIGS[state];
  
  if (!stateConfig) {
    throw new Error(`State ${state} not supported`);
  }

  const fplPercentage = calculateFPLPercentage(income, householdSize, state);
  const programs: ProgramRecommendation[] = [];
  const nextSteps: string[] = [];
  const specialNotes: string[] = [];
  let coverageGap = false;

  // Add state-specific special notes
  if (stateConfig.specialNotes) {
    specialNotes.push(...stateConfig.specialNotes);
  }

  // Handle undocumented immigrants
  if (isUndocumented) {
    // Check if state covers undocumented groups
    if (age < 19 && stateConfig.coversUndocumentedChildren && fplPercentage <= (stateConfig.undocumentedChildLimit || 0)) {
      programs.push({
        name: `${stateConfig.programs.chip || stateConfig.programs.medicaid} (State-Funded)`,
        type: 'state_program',
        eligible: true,
        description: `${stateConfig.name} covers children regardless of immigration status`,
        estimatedCost: "Free or low-cost",
        benefits: ["Full medical coverage", "Preventive care", "Dental and vision", "Prescriptions"]
      });
    } else if (isPregnant && stateConfig.coversUndocumentedPregnant && fplPercentage <= (stateConfig.undocumentedPregnantLimit || 0)) {
      programs.push({
        name: `Prenatal Coverage (${stateConfig.programs.medicaid || 'State Program'})`,
        type: 'state_program',
        eligible: true,
        description: `${stateConfig.name} covers prenatal care regardless of immigration status`,
        estimatedCost: "Free",
        benefits: ["Prenatal care", "Labor and delivery", `${stateConfig.postpartumMonths} months postpartum care`, "Newborn care"]
      });
    } else if (age >= 19 && stateConfig.coversUndocumentedAdults && fplPercentage <= (stateConfig.undocumentedAdultLimit || 0)) {
      programs.push({
        name: `${stateConfig.programs.medicaid} (State-Funded)`,
        type: 'state_program',
        eligible: true,
        description: `${stateConfig.name} covers adults regardless of immigration status`,
        estimatedCost: "Free",
        benefits: ["Full medical coverage", "Preventive care", "Hospital care", "Prescriptions"]
      });
    } else {
      // Only emergency Medicaid available
      programs.push({
        name: "Emergency Medicaid",
        type: 'emergency',
        eligible: true,
        description: "Emergency medical services are available regardless of immigration status",
        estimatedCost: "Free",
        benefits: ["Emergency room visits", "Emergency surgery", "Emergency labor and delivery", "Life-threatening conditions"]
      });
      specialNotes.push("Emergency Medicaid covers only urgent, life-threatening conditions and labor/delivery");
      
      nextSteps.push(
        "Visit your nearest Federally Qualified Health Center (FQHC) for primary care on a sliding fee scale",
        "Contact community health organizations for ongoing care options",
        "Some states are expanding coverage - check for updates"
      );
    }
  } else {
    // Documented residents - full eligibility check
    
    // Child eligibility (under 19)
    if (age < 19) {
      if (fplPercentage <= stateConfig.medicaidChildLimit) {
        programs.push({
          name: stateConfig.programs.medicaid,
          type: 'medicaid',
          eligible: true,
          description: `Children's Medicaid in ${stateConfig.name}`,
          estimatedCost: "Free",
          benefits: ["Full medical coverage", "Preventive care and checkups", "Dental and vision", "Prescriptions", "Mental health services"]
        });
      } else if (fplPercentage <= stateConfig.chipLimit) {
        programs.push({
          name: stateConfig.programs.chip,
          type: 'chip',
          eligible: true,
          description: `Children's Health Insurance Program in ${stateConfig.name}`,
          estimatedCost: fplPercentage <= 200 ? "Free or very low cost" : "Low monthly premiums ($15-75/month)",
          benefits: ["Full medical coverage", "Preventive care and checkups", "Dental and vision", "Prescriptions", "Mental health services"]
        });
      } else {
        // Above CHIP limits - marketplace
        programs.push({
          name: "Marketplace Plan with Subsidies",
          type: 'marketplace',
          eligible: fplPercentage <= 400,
          description: "Private insurance with government subsidies to reduce costs",
          estimatedCost: "Reduced premiums based on income",
          benefits: ["Essential health benefits", "Preventive care", "Prescription coverage"]
        });
      }
    }
    // Pregnant individuals
    else if (isPregnant) {
      const effectivePregnancyLimit = Math.max(
        stateConfig.pregnancyLimit,
        stateConfig.pregnancyChipLimit || 0
      );
      
      if (fplPercentage <= stateConfig.pregnancyLimit) {
        programs.push({
          name: `Pregnancy ${stateConfig.programs.medicaid}`,
          type: 'medicaid',
          eligible: true,
          description: `Pregnancy Medicaid in ${stateConfig.name}`,
          estimatedCost: "Free",
          benefits: ["Complete prenatal care", "Labor and delivery", `${stateConfig.postpartumMonths} months postpartum coverage`, "Newborn coverage for first year"]
        });
      } else if (stateConfig.pregnancyChipLimit && fplPercentage <= stateConfig.pregnancyChipLimit) {
        programs.push({
          name: `${stateConfig.programs.chip} Prenatal Coverage`,
          type: 'chip',
          eligible: true,
          description: `Pregnancy coverage through CHIP in ${stateConfig.name}`,
          estimatedCost: "Free or low cost",
          benefits: ["Prenatal care", "Labor and delivery", "Postpartum care"]
        });
      } else if (fplPercentage <= 400) {
        programs.push({
          name: "Marketplace Plan with Subsidies",
          type: 'marketplace',
          eligible: true,
          description: "Pregnancy is a qualifying life event for special enrollment",
          estimatedCost: "Reduced premiums based on income",
          benefits: ["Maternity care", "Prenatal visits", "Labor and delivery", "Newborn care"]
        });
      }
      
      if (stateConfig.postpartumMonths < 12) {
        specialNotes.push(`${stateConfig.name} provides only ${stateConfig.postpartumMonths} months of postpartum coverage`);
      }
    }
    // Adults 19-64
    else if (age >= 19 && age < 65) {
      // Check Medicaid eligibility
      if (fplPercentage <= stateConfig.medicaidAdultLimit) {
        programs.push({
          name: stateConfig.programs.medicaid,
          type: 'medicaid',
          eligible: true,
          description: `Adult Medicaid in ${stateConfig.name}`,
          estimatedCost: "Free",
          benefits: ["Full medical coverage", "Primary care and specialists", "Hospital care", "Prescriptions", "Mental health services", "Preventive care"]
        });
      }
      // Check for coverage gap (non-expansion states)
      else if (!stateConfig.medicaidExpansion && fplPercentage < 100) {
        coverageGap = true;
        specialNotes.push(`${stateConfig.name} has not expanded Medicaid. Adults with income ${stateConfig.medicaidAdultLimit}% to 100% FPL fall into a "coverage gap" where they are not eligible for Medicaid or marketplace subsidies.`);
        
        programs.push({
          name: "Coverage Gap - Limited Options",
          type: 'emergency',
          eligible: false,
          description: "You may fall into the Medicaid coverage gap",
          estimatedCost: "N/A",
          benefits: []
        });
        
        nextSteps.push(
          "Visit Federally Qualified Health Centers (FQHCs) for sliding-fee care",
          "Check for free or charitable clinics in your area",
          "Contact hospitals about financial assistance programs",
          "Monitor for future Medicaid expansion in your state"
        );
      }
      // Check Essential Plan (NY) or Basic Health Program (MN, NY, NM)
      else if (stateConfig.hasEssentialPlan && fplPercentage <= (stateConfig.essentialPlanLimit || 200)) {
        programs.push({
          name: "Essential Plan",
          type: 'essential_plan',
          eligible: true,
          description: `Low-cost coverage for ${stateConfig.medicaidAdultLimit}%-${stateConfig.essentialPlanLimit}% FPL`,
          estimatedCost: fplPercentage <= 150 ? "$0/month" : "$15-20/month",
          benefits: ["Full medical coverage", "Dental care", "Vision care", "Prescriptions", "No deductibles", "Low copays"]
        });
      } else if (stateConfig.hasBasicHealthProgram && fplPercentage <= (stateConfig.basicHealthProgramLimit || 200)) {
        programs.push({
          name: "Basic Health Program",
          type: 'basic_health',
          eligible: true,
          description: `State Basic Health Program for ${stateConfig.medicaidAdultLimit}%-${stateConfig.basicHealthProgramLimit}% FPL`,
          estimatedCost: "$0-80/month based on income",
          benefits: ["Full medical coverage", "Low or no cost-sharing", "Prescription coverage"]
        });
      }
      // Marketplace with subsidies
      else if (fplPercentage >= 100 && fplPercentage <= 400) {
        const hasCSR = fplPercentage <= 250;
        programs.push({
          name: "Marketplace Plan with Subsidies",
          type: 'marketplace',
          eligible: true,
          description: `Private insurance through ${stateConfig.marketplaceType === 'state' ? stateConfig.enrollmentSite : 'HealthCare.gov'}`,
          estimatedCost: hasCSR ? "Reduced premiums and out-of-pocket costs" : "Reduced premiums based on income",
          benefits: [
            "Essential health benefits",
            "Preventive care",
            "Prescription coverage",
            hasCSR ? "Cost-Sharing Reductions (lower deductibles and copays on Silver plans)" : "Standard cost-sharing"
          ]
        });
        
        if (stateConfig.stateSubsidies) {
          specialNotes.push(stateConfig.stateSubsidyDescription || "Additional state subsidies may be available");
        }
      }
      // Above 400% FPL - still eligible through 2025 with ARPA subsidies
      else if (fplPercentage > 400) {
        programs.push({
          name: "Marketplace Plan",
          type: 'marketplace',
          eligible: true,
          description: "Through 2025, subsidies are available above 400% FPL under ARPA extensions",
          estimatedCost: "Premiums capped at percentage of income",
          benefits: ["Essential health benefits", "Preventive care", "Prescription coverage"]
        });
        specialNotes.push("Federal subsidies above 400% FPL are available through 2025 under the Inflation Reduction Act extension");
      }
    }
    // Seniors 65+
    else if (age >= 65) {
      programs.push({
        name: "Medicare",
        type: 'medicaid',
        eligible: true,
        description: "Federal health insurance for seniors",
        estimatedCost: "Part A usually free; Part B ~$174/month (2025)",
        benefits: ["Hospital coverage (Part A)", "Medical coverage (Part B)", "Prescription drugs (Part D)", "Preventive care"]
      });
      
      // Check for Medicare Savings Programs
      if (fplPercentage <= 100) {
        programs.push({
          name: "Qualified Medicare Beneficiary (QMB)",
          type: 'state_program',
          eligible: true,
          description: "Pays Medicare premiums, deductibles, and copays",
          estimatedCost: "Free assistance",
          benefits: ["Pays Part A & B premiums", "Pays deductibles and coinsurance"]
        });
      } else if (fplPercentage <= 120) {
        programs.push({
          name: "Specified Low-Income Medicare Beneficiary (SLMB)",
          type: 'state_program',
          eligible: true,
          description: "Pays Medicare Part B premium",
          estimatedCost: "Free premium assistance",
          benefits: ["Pays Part B premium (~$174/month savings)"]
        });
      } else if (fplPercentage <= 135) {
        programs.push({
          name: "Qualifying Individual (QI)",
          type: 'state_program',
          eligible: true,
          description: "Pays Medicare Part B premium",
          estimatedCost: "Free premium assistance",
          benefits: ["Pays Part B premium (~$174/month savings)"]
        });
      }
      
      // Low-Income Subsidy (Extra Help) for Part D
      if (fplPercentage <= 150) {
        programs.push({
          name: "Extra Help (Low-Income Subsidy)",
          type: 'state_program',
          eligible: true,
          description: "Helps pay prescription drug costs",
          estimatedCost: "Reduced or free drug coverage",
          benefits: ["Lower Part D premiums", "Lower deductibles", "Reduced copays for medications"]
        });
      }
      
      // Dual eligibility (Medicare + Medicaid)
      if (fplPercentage <= stateConfig.medicaidAdultLimit) {
        programs.push({
          name: `Dual Eligible: Medicare + ${stateConfig.programs.medicaid}`,
          type: 'medicaid',
          eligible: true,
          description: "Qualify for both Medicare and Medicaid",
          estimatedCost: "Free or very low cost",
          benefits: ["Medicare pays first", "Medicaid covers remaining costs", "Long-term care coverage", "Dental and vision (in most states)"]
        });
      }
    }
  }

  // Build primary message and next steps
  let primaryMessage: string;
  let explanation: string;
  const eligiblePrograms = programs.filter(p => p.eligible);

  if (eligiblePrograms.length === 0 || coverageGap) {
    primaryMessage = coverageGap 
      ? `You may fall into the coverage gap in ${stateConfig.name}`
      : `Based on your information, coverage options may be limited in ${stateConfig.name}`;
    explanation = `Your annual income of $${income.toLocaleString()} for a household of ${householdSize} places you at ${fplPercentage}% of the Federal Poverty Level.`;
    
    if (!coverageGap) {
      nextSteps.push(
        "Visit a Federally Qualified Health Center (FQHC) for sliding-fee care",
        "Check for free clinics in your area",
        "Contact HealthBridge for assistance finding options"
      );
    }
  } else {
    const mainProgram = eligiblePrograms[0];
    primaryMessage = `You may qualify for ${mainProgram.name} in ${stateConfig.name}`;
    explanation = `Your annual income of $${income.toLocaleString()} for a household of ${householdSize} places you at ${fplPercentage}% of the Federal Poverty Level. Based on ${stateConfig.name}'s eligibility rules, you may qualify for the following programs.`;
    
    nextSteps.push(
      `Apply online at ${stateConfig.enrollmentSite}`,
      "Gather required documents: ID, proof of income, Social Security card, proof of residency",
      "Contact HealthBridge for free enrollment assistance"
    );
  }

  return {
    eligible: eligiblePrograms.length > 0,
    programs,
    fplPercentage,
    stateConfig,
    primaryMessage,
    explanation,
    coverageGap,
    nextSteps,
    enrollmentUrl: stateConfig.marketplaceType === 'federal' ? 'https://healthcare.gov' : `https://${stateConfig.enrollmentSite}`,
    specialNotes
  };
}

// Validation functions
export function validateInput(input: Partial<EligibilityInput>): string[] {
  const errors: string[] = [];

  if (input.income === undefined || input.income < 0) {
    errors.push("Income must be a positive number");
  }

  if (!input.householdSize || input.householdSize < 1 || input.householdSize > 20) {
    errors.push("Household size must be between 1 and 20");
  }

  if (input.age === undefined || input.age < 0 || input.age > 120) {
    errors.push("Age must be between 0 and 120");
  }

  if (!input.state || !STATE_CONFIGS[input.state]) {
    errors.push("Please select a valid state");
  }

  return errors;
}

// Format income to handle commas
export function parseIncome(incomeString: string): number {
  const cleaned = incomeString.replace(/[,\s$]/g, '');
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? 0 : parsed;
}

// Get all state options for dropdown
export function getStateOptions(): { value: string; label: string }[] {
  return Object.entries(STATE_CONFIGS)
    .map(([abbrev, config]) => ({
      value: abbrev,
      label: config.name
    }))
    .sort((a, b) => a.label.localeCompare(b.label));
}
