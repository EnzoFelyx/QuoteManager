export const LANGUAGES = {
    pt_br: 'Português',
    en_us: 'English',
} as const;

export type Language = keyof typeof LANGUAGES;