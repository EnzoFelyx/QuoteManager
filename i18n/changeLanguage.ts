import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from 'i18next';
import { Language } from './languages';

const LANGUAGE_KEY = '@app_language';

export async function changeLanguage(language: Language) {
    await AsyncStorage.setItem(LANGUAGE_KEY, language);
    await i18n.changeLanguage(language);
}

export async function loadSavedLanguage() {
    const savedLanguage = await AsyncStorage.getItem(LANGUAGE_KEY);
    if (savedLanguage) {
        await i18n.changeLanguage(savedLanguage);
    }
}
