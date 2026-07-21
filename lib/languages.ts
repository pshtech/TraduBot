export const languages = [
  { code: 'en-US', name: 'Inglês', native: 'English', short: 'EN' },
  { code: 'es-ES', name: 'Espanhol', native: 'Español', short: 'ES' },
  { code: 'de-DE', name: 'Alemão', native: 'Deutsch', short: 'DE' },
  { code: 'ja-JP', name: 'Japonês', native: '日本語', short: 'JA' },
  { code: 'fr-FR', name: 'Francês', native: 'Français', short: 'FR' },
  { code: 'it-IT', name: 'Italiano', native: 'Italiano', short: 'IT' },
] as const

export type LanguageCode = (typeof languages)[number]['code']
