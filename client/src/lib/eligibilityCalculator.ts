// 2025 Federal Poverty Level Guidelines
export const FPL_2025 = {
  1: 15060,
  2: 20440,
  3: 25820,
  4: 31200,
  5: 36580,
  6: 41960,
  7: 47340,
  8: 52720,
};

// Calculate FPL for household sizes > 8 (add $5,380 per additional person)
export function getFPL(householdSize: number): number {
  if (householdSize <= 8) {
    return FPL_2025[householdSize as keyof typeof FPL_2025];
  }
  return FPL_2025[8] + (householdSize - 8) * 5380;
}

// Calculate FPL percentage
export function calculateFPLPercentage(income: number, householdSize: number): number {
  const fpl = getFPL(householdSize);
  return Math.round((income / fpl) * 100);
}

// State configurations with specific eligibility rules
export const STATE_CONFIGS = {
  NY: {
    name: "New York",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    chipLimit: 223,
    essentialPlan: true,
    essentialPlanLimit: 200,
    enrollmentSite: "nystateofhealth.ny.gov",
    programs: {
      medicaid: "Medicaid",
      chip: "Child Health Plus",
      essential: "Essential Plan"
    }
  },
  CA: {
    name: "California",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    chipLimit: 266,
    essentialPlan: false,
    enrollmentSite: "coveredca.com",
    programs: {
      medicaid: "Medi-Cal",
      chip: "Healthy Families"
    }
  },
  TX: {
    name: "Texas",
    medicaidExpansion: false,
    medicaidAdultLimit: 15,
    chipLimit: 201,
    essentialPlan: false,
    enrollmentSite: "healthcare.gov",
    programs: {
      medicaid: "Texas Medicaid",
      chip: "CHIP"
    }
  },
  FL: {
    name: "Florida",
    medicaidExpansion: false,
    medicaidAdultLimit: 32,
    chipLimit: 200,
    essentialPlan: false,
    enrollmentSite: "healthcare.gov",
    programs: {
      medicaid: "Florida Medicaid",
      chip: "Florida KidCare"
    }
  },
  IL: {
    name: "Illinois",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    chipLimit: 208,
    essentialPlan: false,
    enrollmentSite: "getcoveredillinois.gov",
    programs: {
      medicaid: "Illinois Medicaid",
      chip: "All Kids"
    }
  },
  PA: {
    name: "Pennsylvania",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    chipLimit: 208,
    essentialPlan: false,
    enrollmentSite: "pennie.com",
    programs: {
      medicaid: "Pennsylvania Medicaid",
      chip: "CHIP"
    }
  },
  OH: {
    name: "Ohio",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    chipLimit: 208,
    essentialPlan: false,
    enrollmentSite: "healthcare.gov",
    programs: {
      medicaid: "Ohio Medicaid",
      chip: "Healthy Start"
    }
  },
  GA: {
    name: "Georgia",
    medicaidExpansion: false,
    medicaidAdultLimit: 35,
    chipLimit: 208,
    essentialPlan: false,
    enrollmentSite: "healthcare.gov",
    programs: {
      medicaid: "Georgia Medicaid",
      chip: "PeachCare for Kids"
    }
  },
  NC: {
    name: "North Carolina",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    chipLimit: 208,
    essentialPlan: false,
    enrollmentSite: "healthcare.gov",
    programs: {
      medicaid: "North Carolina Medicaid",
      chip: "NC Health Choice"
    }
  },
  MI: {
    name: "Michigan",
    medicaidExpansion: true,
    medicaidAdultLimit: 138,
    chipLimit: 208,
    essentialPlan: false,
    enrollmentSite: "healthcare.gov",
    programs: {
      medicaid: "Michigan Medicaid",
      chip: "MIChild"
    }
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
  programs: string[];
  fplPercentage: number;
  primaryMessage: string;
  explanation: string;
  benefits: string[];
  nextSteps: string[];
  enrollmentUrl: string;
  specialNotes: string[];
}

export function calculateEligibility(input: EligibilityInput): EligibilityResult {
  const { income, householdSize, state, age, isPregnant, hasDisability, isUndocumented } = input;
  const stateConfig = STATE_CONFIGS[state as keyof typeof STATE_CONFIGS];
  
  if (!stateConfig) {
    throw new Error(`State ${state} not supported`);
  }

  const fplPercentage = calculateFPLPercentage(income, householdSize);
  const programs: string[] = [];
  const benefits: string[] = [];
  const nextSteps: string[] = [];
  const specialNotes: string[] = [];

  // Special cases for undocumented individuals
  if (isUndocumented) {
    return {
      eligible: true,
      programs: ["Emergency Medicaid"],
      fplPercentage,
      primaryMessage: "You may qualify for Emergency Medicaid",
      explanation: `Emergency Medicaid covers emergency medical services regardless of immigration status. Your income of $${income.toLocaleString()} for a household of ${householdSize} places you at ${fplPercentage}% of the Federal Poverty Level.`,
      benefits: [
        "Emergency room visits",
        "Emergency surgery",
        "Emergency dialysis",
        "Emergency pregnancy care"
      ],
      nextSteps: [
        "Visit your nearest hospital emergency room when needed",
        "Contact local community health centers for ongoing care",
        "Speak with a HealthBridge navigator for additional resources"
      ],
      enrollmentUrl: "https://healthbridgeus.com/contact",
      specialNotes: ["Emergency Medicaid does not cover routine or preventive care"]
    };
  }

  // Child eligibility (under 19)
  if (age < 19) {
    if (fplPercentage <= stateConfig.chipLimit) {
      programs.push(stateConfig.programs.chip);
      benefits.push(
        "Comprehensive medical coverage",
        "Dental and vision care",
        "Prescription medications",
        "Preventive care and checkups",
        "Mental health services"
      );
      nextSteps.push(
        `Apply online at ${stateConfig.enrollmentSite}`,
        "Gather required documents (birth certificate, proof of income)",
        "Contact HealthBridge for enrollment assistance"
      );
    }
  }

  // Adult Medicaid eligibility
  if (age >= 19 && age < 65) {
    if (fplPercentage <= stateConfig.medicaidAdultLimit) {
      programs.push(stateConfig.programs.medicaid);
      benefits.push(
        "Full medical coverage with no monthly premium",
        "Primary care and specialist visits",
        "Hospital care",
        "Prescription medications",
        "Mental health and substance abuse treatment",
        "Preventive care"
      );
    }
    
    // Essential Plan (NY only)
    if (state === 'NY' && fplPercentage <= 200 && fplPercentage > stateConfig.medicaidAdultLimit) {
      programs.push("Essential Plan");
      benefits.push(
        "Low-cost comprehensive coverage",
        "Monthly premium of $20 or less",
        "Primary care and specialist visits",
        "Prescription drug coverage",
        "Mental health services"
      );
    }
  }

  // Medicare eligibility (65+)
  if (age >= 65) {
    programs.push("Medicare");
    benefits.push(
      "Medicare Part A (hospital coverage)",
      "Medicare Part B (medical coverage)",
      "Option to add Part D (prescription drugs)"
    );
    
    if (fplPercentage <= 135) {
      programs.push("Medicare Savings Program");
      specialNotes.push("You may qualify for help paying Medicare premiums and costs");
    }
  }

  // Pregnancy eligibility
  if (isPregnant) {
    const pregnancyLimit = Math.max(stateConfig.medicaidAdultLimit, 138);
    if (fplPercentage <= pregnancyLimit) {
      if (!programs.includes(stateConfig.programs.medicaid)) {
        programs.push("Pregnancy Medicaid");
      }
      specialNotes.push("Pregnant individuals have expanded Medicaid eligibility");
    }
  }

  // Marketplace subsidies
  if (fplPercentage > stateConfig.medicaidAdultLimit && fplPercentage <= 400 && age >= 19 && age < 65) {
    programs.push("Marketplace Plan with Subsidies");
    benefits.push(
      "Premium tax credits to reduce monthly costs",
      "Cost-sharing reductions for lower out-of-pocket costs",
      "Essential health benefits coverage"
    );
  }

  // Determine primary message and next steps
  let primaryMessage: string;
  let explanation: string;

  if (programs.length === 0) {
    primaryMessage = "You may not currently qualify for free or low-cost coverage, but here's what you can do";
    explanation = `Your annual income of $${income.toLocaleString()} for a household of ${householdSize} places you at approximately ${fplPercentage}% of the Federal Poverty Level. While this income level may not qualify for government programs in ${stateConfig.name}, you still have options.`;
    nextSteps.push(
      "Check private insurance options on healthcare.gov",
      "Look into short-term health plans",
      "Contact local community health centers for sliding-fee care",
      "Consider health sharing plans as an alternative"
    );
  } else {
    const mainProgram = programs[0];
    primaryMessage = `You may qualify for ${mainProgram} in ${stateConfig.name}`;
    explanation = `Your annual income of $${income.toLocaleString()} for a household of ${householdSize} places you at approximately ${fplPercentage}% of the Federal Poverty Level. In ${stateConfig.name}, this income level may qualify you for ${programs.join(", ")}.`;
    
    nextSteps.push(
      `Apply online at ${stateConfig.enrollmentSite}`,
      "Gather required documents (ID, proof of income, Social Security card)",
      "Contact HealthBridge for free enrollment assistance"
    );
  }

  return {
    eligible: programs.length > 0,
    programs,
    fplPercentage,
    primaryMessage,
    explanation,
    benefits,
    nextSteps,
    enrollmentUrl: `https://${stateConfig.enrollmentSite}`,
    specialNotes
  };
}

// Validation functions
export function validateInput(input: Partial<EligibilityInput>): string[] {
  const errors: string[] = [];

  if (!input.income || input.income < 0) {
    errors.push("Income must be a positive number");
  }

  if (!input.householdSize || input.householdSize < 1 || input.householdSize > 20) {
    errors.push("Household size must be between 1 and 20");
  }

  if (!input.age || input.age < 0 || input.age > 120) {
    errors.push("Age must be between 0 and 120");
  }

  if (!input.state || !STATE_CONFIGS[input.state as keyof typeof STATE_CONFIGS]) {
    errors.push("Please select a valid state");
  }

  return errors;
}

// Format income to handle commas
export function parseIncome(incomeString: string): number {
  const cleaned = incomeString.replace(/[,\s$]/g, '');
  return parseInt(cleaned, 10);
}