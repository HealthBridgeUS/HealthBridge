import SwiftUI

// MARK: - Language Manager
class LanguageManager: ObservableObject {
    static let shared = LanguageManager()

    @AppStorage("selectedLanguage") var languageCode: String = "en" {
        didSet { objectWillChange.send() }
    }

    var isRTL: Bool {
        languageCode == "ar" || languageCode == "ur"
    }

    var textAlignment: TextAlignment {
        isRTL ? .trailing : .leading
    }

    var layoutDirection: LayoutDirection {
        isRTL ? .rightToLeft : .leftToRight
    }

    // MARK: - Lookup

    /// Basic key lookup with English fallback
    func t(_ key: String) -> String {
        let dict = TranslationLoader.shared.translations(for: languageCode)
        if let value = dict[key], !value.isEmpty {
            return value
        }
        // Fallback to English
        if languageCode != "en" {
            let en = TranslationLoader.shared.translations(for: "en")
            if let value = en[key], !value.isEmpty {
                return value
            }
        }
        return key
    }

    /// Single %@ substitution
    func t(_ key: String, _ value: String) -> String {
        t(key).replacingOccurrences(of: "%@", with: value)
    }

    /// %d (integer) substitution
    func t(_ key: String, count: Int) -> String {
        t(key).replacingOccurrences(of: "%d", with: "\(count)")
    }

    /// Two-value substitution: %1@ and %2@
    func t(_ key: String, _ first: String, _ second: String) -> String {
        t(key)
            .replacingOccurrences(of: "%1@", with: first)
            .replacingOccurrences(of: "%2@", with: second)
    }

    // MARK: - Supported Languages

    static let supportedLanguages: [(code: String, nativeName: String, englishName: String, flag: String)] = [
        ("en", "English",    "English",    "🇺🇸"),
        ("es", "Español",    "Spanish",    "🇪🇸"),
        ("zh", "中文",        "Chinese",    "🇨🇳"),
        ("fr", "Français",   "French",     "🇫🇷"),
        ("it", "Italiano",   "Italian",    "🇮🇹"),
        ("ar", "العربية",    "Arabic",     "🇸🇦"),
        ("hi", "हिन्दी",     "Hindi",      "🇮🇳"),
        ("bn", "বাংলা",      "Bengali",    "🇧🇩"),
        ("ru", "Русский",    "Russian",    "🇷🇺"),
        ("pt", "Português",  "Portuguese", "🇧🇷"),
        ("ja", "日本語",      "Japanese",   "🇯🇵"),
        ("de", "Deutsch",    "German",     "🇩🇪"),
        ("ko", "한국어",      "Korean",     "🇰🇷"),
        ("vi", "Tiếng Việt", "Vietnamese", "🇻🇳"),
        ("tl", "Filipino",   "Tagalog",    "🇵🇭"),
        ("ur", "اردو",       "Urdu",       "🇵🇰"),
        ("pl", "Polski",     "Polish",     "🇵🇱"),
        ("ha", "Hausa",      "Hausa",      "🇳🇬"),
    ]
}
