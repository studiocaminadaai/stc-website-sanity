// Languages and site profile of the Studio that is running, from the site's .env file:
//   SANITY_STUDIO_LANGUAGES="en,de"   first = main language; the others get translation fields
//   SANITY_STUDIO_PROFILE="musician"  shows the artist fields and the Concert / Recording / Lead types
// NOUM and OREM set neither, so their Studios show no new fields.
// The website reads the same choice from Site Config (Languages, Site profile), so these
// env values only decide what the Studio shows, never what the website does.

const LANGUAGE_TITLES: Record<string, string> = {
  en: 'English', de: 'German', fr: 'French', it: 'Italian', es: 'Spanish', zh: 'Chinese', rm: 'Romansh',
}

export const STUDIO_LANGUAGES = String(process.env.SANITY_STUDIO_LANGUAGES || 'en')
  .split(',').map((s) => s.trim().toLowerCase()).filter(Boolean)
export const MAIN_LANGUAGE = STUDIO_LANGUAGES[0] || 'en'
export const EXTRA_LANGUAGES = STUDIO_LANGUAGES.slice(1)
export const IS_MUSICIAN_STUDIO = String(process.env.SANITY_STUDIO_PROFILE || '').trim() === 'musician'

export const languageTitle = (code: string) => LANGUAGE_TITLES[code] || code.toUpperCase()

/**
 * Returns the field itself plus one translation field per extra language, named
 * `<name>_<lang>` (e.g. content_de), right after it. Translation fields have no initial value
 * and no validation: empty means "show the main-language text".
 */
export function withTranslations<T extends Record<string, any>>(field: T): T[] {
  const copies = EXTRA_LANGUAGES.map((lang) => {
    const {initialValue, validation, ...rest} = field as any
    return {
      ...rest,
      name: `${field.name}_${lang}`,
      title: `${field.title || field.name} (${languageTitle(lang)})`,
      description: `${languageTitle(lang)} version. Leave empty to show the ${languageTitle(MAIN_LANGUAGE)} text.`,
    } as T
  })
  return [field, ...copies]
}
