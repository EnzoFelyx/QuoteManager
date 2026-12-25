import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

import ptBR from '../config/locales/pt_BR.json';
import enUS from '../config/locales/en_US.json';

const resources = {
    pt_br: { translation: ptBR },
    en_us: { translation: enUS },
} as const;

type Language = keyof typeof resources;

const deviceLanguageRaw =
    Localization.getLocales()?.[0]?.languageTag
        ?.toLowerCase()
        .replace('-', '_') ?? 'pt_br';

const language: Language =
    deviceLanguageRaw in resources
        ? (deviceLanguageRaw as Language)
        : 'pt_br';

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: language,
        fallbackLng: 'pt_br',
        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;
