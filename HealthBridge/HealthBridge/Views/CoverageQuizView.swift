import SwiftUI

struct CoverageQuizView: View {
    @EnvironmentObject var lang: LanguageManager
    @StateObject private var viewModel = CoverageQuizViewModel()

    var body: some View {
        ScrollView {
            if viewModel.showResults {
                resultsView
            } else {
                quizFormView
            }
        }
        .background(Color.siteBg)
        .navigationTitle(lang.t("quiz.nav.title"))
        .navigationBarTitleDisplayMode(.inline)
    }

    // MARK: - Quiz Form View
    private var quizFormView: some View {
        VStack(spacing: AppTheme.spacingLG) {
            // Header
            VStack(spacing: AppTheme.spacingMD) {
                Text(lang.t("quiz.header.title"))
                    .font(.appHeadline())
                    .foregroundColor(.textPrimary)
                    .multilineTextAlignment(.center)

                Text(lang.t("quiz.header.subtitle"))
                    .font(.appBody())
                    .foregroundColor(.textMuted)
                    .multilineTextAlignment(.center)
            }
            .padding(AppTheme.spacingMD)

            // Household Information Section
            VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                HStack {
                    Image(systemName: "dollarsign.circle")
                        .foregroundColor(.successGreen)
                    Text(lang.t("quiz.household.title"))
                        .font(.headline)
                }

                Text(lang.t("quiz.household.subtitle"))
                    .font(.appCaption())
                    .foregroundColor(.textMuted)

                FormField(
                    label: lang.t("quiz.household.income"),
                    text: $viewModel.income,
                    placeholder: lang.t("quiz.household.income_placeholder"),
                    isRequired: true,
                    keyboardType: .numberPad
                )

                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text(lang.t("quiz.household.size"))
                        .font(.appCaption())
                        .fontWeight(.medium)

                    Picker(lang.t("quiz.household.size"), selection: $viewModel.householdSize) {
                        Text(lang.t("quiz.household.size_placeholder")).tag(0)
                        ForEach(1...11, id: \.self) { size in
                            Text(size == 11 ? "11+ \(lang.t("quiz.household.people_many", ""))" : size == 1 ? lang.t("quiz.household.people_one") : "\(size) people").tag(size)
                        }
                    }
                    .pickerStyle(MenuPickerStyle())
                    .inputFieldStyle()
                }
            }
            .padding(AppTheme.spacingLG)
            .glassCard()

            // Location & Personal Information Section
            VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                HStack {
                    Image(systemName: "mappin.circle")
                        .foregroundColor(.primaryBlue)
                    Text(lang.t("quiz.location.title"))
                        .font(.headline)
                }

                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text(lang.t("quiz.location.state"))
                        .font(.appCaption())
                        .fontWeight(.medium)

                    Picker(lang.t("quiz.location.state"), selection: $viewModel.selectedState) {
                        Text(lang.t("quiz.location.state_placeholder")).tag("")
                        ForEach(USState.allStates) { state in
                            Text(state.name).tag(state.code)
                        }
                    }
                    .pickerStyle(MenuPickerStyle())
                    .inputFieldStyle()
                }

                FormField(
                    label: lang.t("quiz.location.age"),
                    text: $viewModel.age,
                    placeholder: lang.t("quiz.location.age_placeholder"),
                    isRequired: true,
                    keyboardType: .numberPad
                )
            }
            .padding(AppTheme.spacingLG)
            .glassCard()

            // Additional Information Section
            VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                HStack {
                    Image(systemName: "person.circle")
                        .foregroundColor(Color(hex: "9333ea"))
                    Text(lang.t("quiz.additional.title"))
                        .font(.headline)
                }

                Text(lang.t("quiz.additional.subtitle"))
                    .font(.appCaption())
                    .foregroundColor(.textMuted)

                CheckboxField(
                    label: lang.t("quiz.additional.pregnant"),
                    description: lang.t("quiz.additional.pregnant_desc"),
                    isChecked: $viewModel.isPregnant
                )

                CheckboxField(
                    label: lang.t("quiz.additional.disability"),
                    description: lang.t("quiz.additional.disability_desc"),
                    isChecked: $viewModel.hasDisability
                )

                CheckboxField(
                    label: lang.t("quiz.additional.undocumented"),
                    description: lang.t("quiz.additional.undocumented_desc"),
                    isChecked: $viewModel.isUndocumented
                )

                CheckboxField(
                    label: lang.t("quiz.additional.lost_insurance"),
                    description: lang.t("quiz.additional.lost_insurance_desc"),
                    isChecked: $viewModel.recentlyLostInsurance
                )
            }
            .padding(AppTheme.spacingLG)
            .glassCard()

            // Submit Button
            Button(action: viewModel.calculateEligibility) {
                HStack {
                    if viewModel.isSubmitting {
                        ProgressView()
                            .progressViewStyle(CircularProgressViewStyle(tint: .white))
                        Text(lang.t("quiz.submit.calculating"))
                    } else {
                        Image(systemName: "arrow.right")
                        Text(lang.t("quiz.submit.get_results"))
                    }
                }
                .frame(maxWidth: .infinity)
                .glassButtonStyle()
            }
            .disabled(viewModel.isSubmitting || !viewModel.isFormValid)

            // Information Notice
            HStack(alignment: .top, spacing: AppTheme.spacingSM) {
                Image(systemName: "info.circle")
                    .foregroundColor(.primaryBlue)

                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text(lang.t("quiz.info.title"))
                        .font(.headline)
                        .foregroundColor(Color(hex: "1e40af"))

                    Text(lang.t("quiz.info.body"))
                        .font(.appCaption())
                        .foregroundColor(Color(hex: "1d4ed8"))
                }
            }
            .padding(AppTheme.spacingLG)
            .background(Color(hex: "eff6ff"))
            .glassCard()
        }
        .padding(AppTheme.spacingMD)
    }

    // MARK: - Results View
    private var resultsView: some View {
        VStack(spacing: AppTheme.spacingLG) {
            VStack(spacing: AppTheme.spacingMD) {
                Text(lang.t("quiz.results.title"))
                    .font(.appHeadline())
                    .foregroundColor(.textPrimary)

                Text(lang.t("quiz.results.subtitle"))
                    .font(.appBody())
                    .foregroundColor(.textMuted)
            }

            if let result = viewModel.eligibilityResult {
                // Primary Message Card
                VStack(spacing: AppTheme.spacingMD) {
                    Image(systemName: result.eligible ? "checkmark.circle.fill" : "info.circle.fill")
                        .font(.system(size: 64))
                        .foregroundColor(result.eligible ? .successGreen : .primaryBlue)

                    Text(result.primaryMessage)
                        .font(.appSubheadline())
                        .foregroundColor(.textPrimary)
                        .multilineTextAlignment(.center)

                    Text(result.explanation)
                        .font(.appBody())
                        .foregroundColor(.textSecondary)
                        .multilineTextAlignment(.center)
                }
                .padding(AppTheme.spacingLG)
                .frame(maxWidth: .infinity)
                .background(Color(hex: "dcfce7"))
                .glassCard()

                // Available Programs
                if !result.programs.isEmpty {
                    VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                        HStack {
                            Image(systemName: "shield")
                                .foregroundColor(.primaryBlue)
                            Text(lang.t("quiz.results.programs"))
                                .font(.headline)
                        }

                        ForEach(result.programs, id: \.self) { program in
                            HStack {
                                Image(systemName: "checkmark.circle.fill")
                                    .foregroundColor(.successGreen)
                                Text(program)
                                    .font(.appBody())
                                    .fontWeight(.semibold)
                            }
                            .padding(AppTheme.spacingMD)
                            .background(Color(hex: "eff6ff"))
                            .cornerRadius(AppTheme.cornerRadius)
                        }
                    }
                    .padding(AppTheme.spacingLG)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .glassCard()
                }

                // Benefits
                if !result.benefits.isEmpty {
                    VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                        HStack {
                            Image(systemName: "heart")
                                .foregroundColor(.errorRed)
                            Text(lang.t("quiz.results.benefits"))
                                .font(.headline)
                        }

                        ForEach(result.benefits, id: \.self) { benefit in
                            HStack(alignment: .top) {
                                Image(systemName: "checkmark.circle.fill")
                                    .foregroundColor(.successGreen)
                                    .font(.caption)
                                Text(benefit)
                                    .font(.appBody())
                            }
                        }
                    }
                    .padding(AppTheme.spacingLG)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .glassCard()
                }

                // Next Steps
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    HStack {
                        Image(systemName: "arrow.right.circle")
                            .foregroundColor(.primaryBlue)
                        Text(lang.t("quiz.results.next_steps"))
                            .font(.headline)
                    }

                    ForEach(Array(result.nextSteps.enumerated()), id: \.offset) { index, step in
                        HStack(alignment: .top) {
                            Text("\(index + 1)")
                                .font(.caption)
                                .fontWeight(.bold)
                                .foregroundColor(.white)
                                .frame(width: 24, height: 24)
                                .background(Color.primaryBlue)
                                .clipShape(Circle())

                            Text(step)
                                .font(.appBody())
                        }
                    }

                    HStack(spacing: AppTheme.spacingMD) {
                        Link(destination: URL(string: result.enrollmentUrl)!) {
                            HStack {
                                Image(systemName: "link")
                                Text(lang.t("quiz.results.enroll"))
                            }
                            .frame(maxWidth: .infinity)
                            .glassButtonStyle()
                        }

                        NavigationLink(destination: ContactView()) {
                            HStack {
                                Image(systemName: "phone")
                                Text(lang.t("action.get_help"))
                            }
                            .frame(maxWidth: .infinity)
                            .secondaryButtonStyle()
                        }
                    }
                }
                .padding(AppTheme.spacingLG)
                .frame(maxWidth: .infinity, alignment: .leading)
                .glassCard()

                // Special Notes
                if !result.specialNotes.isEmpty {
                    VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                        HStack {
                            Image(systemName: "exclamationmark.triangle")
                                .foregroundColor(Color(hex: "a16207"))
                            Text(lang.t("quiz.results.notes"))
                                .font(.headline)
                                .foregroundColor(Color(hex: "a16207"))
                        }

                        ForEach(result.specialNotes, id: \.self) { note in
                            HStack(alignment: .top) {
                                Image(systemName: "exclamationmark.triangle.fill")
                                    .foregroundColor(Color(hex: "ca8a04"))
                                    .font(.caption)
                                Text(note)
                                    .font(.appBody())
                            }
                        }
                    }
                    .padding(AppTheme.spacingLG)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .background(Color(hex: "fef3c7"))
                    .glassCard()
                }

                // Privacy Notice
                VStack(spacing: AppTheme.spacingMD) {
                    Image(systemName: "lock.shield")
                        .font(.title)
                        .foregroundColor(.textMuted)

                    Text(lang.t("quiz.results.privacy.title"))
                        .font(.headline)

                    Text(lang.t("quiz.results.privacy.body"))
                        .font(.appCaption())
                        .foregroundColor(.textMuted)
                        .multilineTextAlignment(.center)
                }
                .padding(AppTheme.spacingLG)
                .frame(maxWidth: .infinity)
                .background(Color(hex: "f3f4f6"))
                .glassCard()

                // Reset Button
                Button(action: viewModel.resetQuiz) {
                    HStack {
                        Image(systemName: "arrow.counterclockwise")
                        Text(lang.t("quiz.results.reset"))
                    }
                    .secondaryButtonStyle()
                }
            }
        }
        .padding(AppTheme.spacingMD)
    }
}

// MARK: - View Model
class CoverageQuizViewModel: ObservableObject {
    @Published var income = ""
    @Published var householdSize = 0
    @Published var selectedState = ""
    @Published var age = ""
    @Published var isPregnant = false
    @Published var hasDisability = false
    @Published var isUndocumented = false
    @Published var recentlyLostInsurance = false

    @Published var isSubmitting = false
    @Published var showResults = false
    @Published var eligibilityResult: EligibilityResult?

    var isFormValid: Bool {
        !income.isEmpty && householdSize > 0 && !selectedState.isEmpty && !age.isEmpty
    }

    func calculateEligibility() {
        isSubmitting = true

        let incomeValue = Double(income.replacingOccurrences(of: ",", with: "")) ?? 0
        let ageValue = Int(age) ?? 0

        DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) { [weak self] in
            guard let self = self else { return }

            let fplThresholds = [
                1: 15060, 2: 20440, 3: 25820, 4: 31200, 5: 36580,
                6: 41960, 7: 47340, 8: 52720
            ]

            let householdFPL = fplThresholds[min(self.householdSize, 8)] ?? 52720 + ((self.householdSize - 8) * 5380)
            let fplPercentage = (incomeValue / Double(householdFPL)) * 100

            var eligible = false
            var primaryMessage = ""
            var explanation = ""
            var programs: [String] = []
            var benefits: [String] = []
            var nextSteps: [String] = []
            var specialNotes: [String] = []
            let enrollmentUrl = "https://www.healthcare.gov"

            if fplPercentage <= 138 {
                eligible = true
                primaryMessage = "You May Qualify for Medicaid!"
                explanation = "Based on your income of $\(self.income), you appear to be eligible for Medicaid coverage in \(self.selectedState)."
                programs = ["Medicaid", "CHIP (if you have children)"]
                benefits = [
                    "Free or very low-cost health coverage",
                    "Doctor visits and hospital stays",
                    "Prescription drugs",
                    "Preventive care",
                    "Mental health services"
                ]
                nextSteps = [
                    "Visit your state's Medicaid website to apply",
                    "Gather required documents (ID, proof of income, residency)",
                    "Submit your application online, by phone, or in person",
                    "Wait for eligibility determination (usually 45 days)"
                ]
            } else if fplPercentage <= 400 {
                eligible = true
                primaryMessage = "You May Qualify for Marketplace Subsidies!"
                explanation = "Based on your income, you may be eligible for premium tax credits and cost-sharing reductions through the Health Insurance Marketplace."
                programs = ["Marketplace with Premium Tax Credits"]
                benefits = [
                    "Lower monthly premiums",
                    "Reduced out-of-pocket costs",
                    "Choice of health plans",
                    "All essential health benefits covered"
                ]
                nextSteps = [
                    "Visit Healthcare.gov to compare plans",
                    "Create an account and complete your application",
                    "Review your subsidy amount",
                    "Choose a plan that fits your needs and budget"
                ]
            } else {
                eligible = false
                primaryMessage = "Marketplace Plans Available"
                explanation = "While you may not qualify for subsidies, you can still purchase health insurance through the Marketplace or directly from insurance companies."
                programs = ["Private Health Insurance"]
                benefits = [
                    "Comprehensive health coverage",
                    "Protection from high medical costs",
                    "Access to preventive care",
                    "Peace of mind"
                ]
                nextSteps = [
                    "Compare plans at Healthcare.gov",
                    "Consider employer-sponsored insurance if available",
                    "Explore high-deductible health plans with HSAs"
                ]
            }

            if self.isPregnant {
                specialNotes.append("Pregnant women often qualify for expanded Medicaid coverage even at higher income levels.")
            }
            if self.hasDisability {
                specialNotes.append("You may qualify for Medicare or additional Medicaid benefits due to disability.")
            }
            if self.isUndocumented {
                specialNotes.append("Emergency Medicaid is available regardless of immigration status. Some states offer additional coverage options.")
            }
            if self.recentlyLostInsurance {
                specialNotes.append("You qualify for a Special Enrollment Period! You have 60 days from losing coverage to enroll.")
            }
            if ageValue >= 65 {
                specialNotes.append("At 65 or older, you may be eligible for Medicare. Visit medicare.gov for more information.")
            }

            self.eligibilityResult = EligibilityResult(
                eligible: eligible,
                primaryMessage: primaryMessage,
                explanation: explanation,
                programs: programs,
                benefits: benefits,
                nextSteps: nextSteps,
                specialNotes: specialNotes,
                enrollmentUrl: enrollmentUrl
            )

            self.showResults = true
            self.isSubmitting = false
        }
    }

    func resetQuiz() {
        income = ""
        householdSize = 0
        selectedState = ""
        age = ""
        isPregnant = false
        hasDisability = false
        isUndocumented = false
        recentlyLostInsurance = false
        eligibilityResult = nil
        showResults = false
    }
}

#Preview {
    NavigationStack {
        CoverageQuizView()
    }
    .environmentObject(LanguageManager.shared)
}
