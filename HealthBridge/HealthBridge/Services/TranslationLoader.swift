import Foundation

// MARK: - Translation Loader
// Mirrors LocalDataManager/ClinicDataRegistry pattern:
// each language has 12 screen-group constant dictionaries merged here.
class TranslationLoader {
    static let shared = TranslationLoader()
    private var cache: [String: [String: String]] = [:]

    func translations(for languageCode: String) -> [String: String] {
        if let cached = cache[languageCode] { return cached }
        let result = load(languageCode)
        cache[languageCode] = result
        return result
    }

    private func load(_ code: String) -> [String: String] {
        var merged: [String: String] = [:]
        let parts: [[String: String]]
        switch code {
        case "en":
            parts = [
                translations_en_app,
                translations_en_home,
                translations_en_clinics,
                translations_en_quiz,
                translations_en_resources,
                translations_en_settings,
                translations_en_insurance,
                translations_en_newsletter,
                translations_en_donate,
                translations_en_events,
                translations_en_about,
                translations_en_contact,
                translations_en_ai,
            ]
        case "es":
            parts = [
                translations_es_app,
                translations_es_home,
                translations_es_clinics,
                translations_es_quiz,
                translations_es_resources,
                translations_es_settings,
                translations_es_insurance,
                translations_es_newsletter,
                translations_es_donate,
                translations_es_events,
                translations_es_about,
                translations_es_contact,
                translations_es_ai,
            ]
        case "zh":
            parts = [
                translations_zh_app,
                translations_zh_home,
                translations_zh_clinics,
                translations_zh_quiz,
                translations_zh_resources,
                translations_zh_settings,
                translations_zh_insurance,
                translations_zh_newsletter,
                translations_zh_donate,
                translations_zh_events,
                translations_zh_about,
                translations_zh_contact,
                translations_zh_ai,
            ]
        case "fr":
            parts = [
                translations_fr_app,
                translations_fr_home,
                translations_fr_clinics,
                translations_fr_quiz,
                translations_fr_resources,
                translations_fr_settings,
                translations_fr_insurance,
                translations_fr_newsletter,
                translations_fr_donate,
                translations_fr_events,
                translations_fr_about,
                translations_fr_contact,
                translations_fr_ai,
            ]
        case "it":
            parts = [
                translations_it_app,
                translations_it_home,
                translations_it_clinics,
                translations_it_quiz,
                translations_it_resources,
                translations_it_settings,
                translations_it_insurance,
                translations_it_newsletter,
                translations_it_donate,
                translations_it_events,
                translations_it_about,
                translations_it_contact,
                translations_it_ai,
            ]
        case "ar":
            parts = [
                translations_ar_app,
                translations_ar_home,
                translations_ar_clinics,
                translations_ar_quiz,
                translations_ar_resources,
                translations_ar_settings,
                translations_ar_insurance,
                translations_ar_newsletter,
                translations_ar_donate,
                translations_ar_events,
                translations_ar_about,
                translations_ar_contact,
                translations_ar_ai,
            ]
        case "hi":
            parts = [
                translations_hi_app,
                translations_hi_home,
                translations_hi_clinics,
                translations_hi_quiz,
                translations_hi_resources,
                translations_hi_settings,
                translations_hi_insurance,
                translations_hi_newsletter,
                translations_hi_donate,
                translations_hi_events,
                translations_hi_about,
                translations_hi_contact,
                translations_hi_ai,
            ]
        case "bn":
            parts = [
                translations_bn_app,
                translations_bn_home,
                translations_bn_clinics,
                translations_bn_quiz,
                translations_bn_resources,
                translations_bn_settings,
                translations_bn_insurance,
                translations_bn_newsletter,
                translations_bn_donate,
                translations_bn_events,
                translations_bn_about,
                translations_bn_contact,
                translations_bn_ai,
            ]
        case "ru":
            parts = [
                translations_ru_app,
                translations_ru_home,
                translations_ru_clinics,
                translations_ru_quiz,
                translations_ru_resources,
                translations_ru_settings,
                translations_ru_insurance,
                translations_ru_newsletter,
                translations_ru_donate,
                translations_ru_events,
                translations_ru_about,
                translations_ru_contact,
                translations_ru_ai,
            ]
        case "pt":
            parts = [
                translations_pt_app,
                translations_pt_home,
                translations_pt_clinics,
                translations_pt_quiz,
                translations_pt_resources,
                translations_pt_settings,
                translations_pt_insurance,
                translations_pt_newsletter,
                translations_pt_donate,
                translations_pt_events,
                translations_pt_about,
                translations_pt_contact,
                translations_pt_ai,
            ]
        case "ja":
            parts = [
                translations_ja_app,
                translations_ja_home,
                translations_ja_clinics,
                translations_ja_quiz,
                translations_ja_resources,
                translations_ja_settings,
                translations_ja_insurance,
                translations_ja_newsletter,
                translations_ja_donate,
                translations_ja_events,
                translations_ja_about,
                translations_ja_contact,
                translations_ja_ai,
            ]
        case "de":
            parts = [
                translations_de_app,
                translations_de_home,
                translations_de_clinics,
                translations_de_quiz,
                translations_de_resources,
                translations_de_settings,
                translations_de_insurance,
                translations_de_newsletter,
                translations_de_donate,
                translations_de_events,
                translations_de_about,
                translations_de_contact,
                translations_de_ai,
            ]
        case "ko":
            parts = [
                translations_ko_app,
                translations_ko_home,
                translations_ko_clinics,
                translations_ko_quiz,
                translations_ko_resources,
                translations_ko_settings,
                translations_ko_insurance,
                translations_ko_newsletter,
                translations_ko_donate,
                translations_ko_events,
                translations_ko_about,
                translations_ko_contact,
                translations_ko_ai,
            ]
        case "vi":
            parts = [
                translations_vi_app,
                translations_vi_home,
                translations_vi_clinics,
                translations_vi_quiz,
                translations_vi_resources,
                translations_vi_settings,
                translations_vi_insurance,
                translations_vi_newsletter,
                translations_vi_donate,
                translations_vi_events,
                translations_vi_about,
                translations_vi_contact,
                translations_vi_ai,
            ]
        case "tl":
            parts = [
                translations_tl_app,
                translations_tl_home,
                translations_tl_clinics,
                translations_tl_quiz,
                translations_tl_resources,
                translations_tl_settings,
                translations_tl_insurance,
                translations_tl_newsletter,
                translations_tl_donate,
                translations_tl_events,
                translations_tl_about,
                translations_tl_contact,
                translations_tl_ai,
            ]
        case "ur":
            parts = [
                translations_ur_app,
                translations_ur_home,
                translations_ur_clinics,
                translations_ur_quiz,
                translations_ur_resources,
                translations_ur_settings,
                translations_ur_insurance,
                translations_ur_newsletter,
                translations_ur_donate,
                translations_ur_events,
                translations_ur_about,
                translations_ur_contact,
                translations_ur_ai,
            ]
        case "pl":
            parts = [
                translations_pl_app,
                translations_pl_home,
                translations_pl_clinics,
                translations_pl_quiz,
                translations_pl_resources,
                translations_pl_settings,
                translations_pl_insurance,
                translations_pl_newsletter,
                translations_pl_donate,
                translations_pl_events,
                translations_pl_about,
                translations_pl_contact,
                translations_pl_ai,
            ]
        case "ha":
            parts = [
                translations_ha_app,
                translations_ha_home,
                translations_ha_clinics,
                translations_ha_quiz,
                translations_ha_resources,
                translations_ha_settings,
                translations_ha_insurance,
                translations_ha_newsletter,
                translations_ha_donate,
                translations_ha_events,
                translations_ha_about,
                translations_ha_contact,
                translations_ha_ai,
            ]
        default:
            // Unknown code → fall back to English
            return load("en")
        }
        for part in parts {
            merged.merge(part) { _, new in new }
        }
        return merged
    }
}
