import SwiftUI

// MARK: - Language Picker Button
// Used in HomeView (prominent card) and SettingsView (compact row)
struct LanguagePickerButton: View {
    @EnvironmentObject var lang: LanguageManager
    @Binding var showPicker: Bool

    private var currentLanguage: (code: String, nativeName: String, englishName: String, flag: String) {
        LanguageManager.supportedLanguages.first { $0.code == lang.languageCode }
            ?? LanguageManager.supportedLanguages[0]
    }

    var body: some View {
        Button(action: { showPicker = true }) {
            HStack(spacing: AppTheme.spacingMD) {
                Text(currentLanguage.flag)
                    .font(.system(size: 32))

                VStack(alignment: .leading, spacing: 2) {
                    Text(lang.t("home.language.title"))
                        .font(.headline)
                        .foregroundColor(.textPrimary)
                    Text("\(currentLanguage.nativeName) · \(currentLanguage.englishName)")
                        .font(.appCaption())
                        .foregroundColor(.textMuted)
                }

                Spacer()

                Image(systemName: "chevron.right")
                    .foregroundColor(.textMuted)
            }
            .padding(AppTheme.spacingMD)
            .glassCard()
        }
        .buttonStyle(PlainButtonStyle())
    }
}

// MARK: - Language Picker Sheet
// Mirrors StatePickerSheet pattern from ClinicsView
struct LanguagePickerSheet: View {
    @EnvironmentObject var lang: LanguageManager
    @Environment(\.dismiss) private var dismiss
    @State private var searchText = ""

    private var filteredLanguages: [(code: String, nativeName: String, englishName: String, flag: String)] {
        if searchText.isEmpty { return LanguageManager.supportedLanguages }
        let q = searchText.lowercased()
        return LanguageManager.supportedLanguages.filter {
            $0.nativeName.lowercased().contains(q) ||
            $0.englishName.lowercased().contains(q) ||
            $0.code.lowercased().contains(q)
        }
    }

    var body: some View {
        NavigationStack {
            VStack(spacing: 0) {
                // Search bar
                HStack {
                    Image(systemName: "magnifyingglass")
                        .foregroundColor(.textMuted)
                    TextField(lang.t("common.search"), text: $searchText)
                        .font(.body)
                }
                .padding(12)
                .background(Color.inputBg)
                .cornerRadius(10)
                .padding(.horizontal)
                .padding(.top, 8)

                // Language list
                List(filteredLanguages, id: \.code) { language in
                    Button(action: {
                        lang.languageCode = language.code
                        dismiss()
                    }) {
                        HStack(spacing: AppTheme.spacingMD) {
                            Text(language.flag)
                                .font(.system(size: 28))

                            VStack(alignment: .leading, spacing: 2) {
                                Text(language.nativeName)
                                    .font(.body)
                                    .foregroundColor(.textPrimary)
                                Text(language.englishName)
                                    .font(.caption)
                                    .foregroundColor(.textMuted)
                            }

                            Spacer()

                            if lang.languageCode == language.code {
                                Image(systemName: "checkmark")
                                    .foregroundColor(.primaryBlue)
                            }
                        }
                    }
                }
                .listStyle(.plain)
            }
            .background(Color.siteBg)
            .navigationTitle(lang.t("home.language.title"))
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) {
                    Button(lang.t("action.done")) { dismiss() }
                }
            }
        }
    }
}
