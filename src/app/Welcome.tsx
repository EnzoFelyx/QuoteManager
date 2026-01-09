import { Button } from '@/components/Button';
import React, { useEffect, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { changeLanguage } from '../../i18n/changeLanguage';
import { fontFamily } from '@/styles/fontFamily';
import { colors } from '@/styles/colors';
import { ChevronRight } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';

type Language = 'pt_br' | 'en_us';

export default function Welcome() {

    const { t, i18n } = useTranslation()
    const [language, setLanguage] = useState<Language>('pt_br');

    const navigation = useNavigation();

    function handleStart() {
        navigation.reset({
            index: 0,
            routes: [{ name: 'app' }],
        });
    }

    function getButtonVariant(
        current: Language,
        buttonLang: Language
    ) {
        return current === buttonLang ? 'tertiary' : 'secondary';
    }

    function handleChangeLanguage(lang: Language) {
        setLanguage(lang);
        changeLanguage(lang)
    }

    useEffect(() => {
        const currentLanguage = i18n.language as Language;

        if (currentLanguage === 'pt_br' || currentLanguage === 'en_us') {
            setLanguage(currentLanguage);
        }
    }, [i18n.language]);

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <View style={{ paddingHorizontal: 16 }}>
                        <Text style={styles.welcome}>
                            {t("welcome.title")}
                        </Text>
                        <Text style={styles.title}>
                            Quote Manager
                        </Text>
                    </View>
                    <View style={{ paddingHorizontal: 16, marginTop: 20 }}>
                        <Text style={styles.description}>
                            {t("welcome.description")}
                        </Text>
                    </View>
                </View>

                <View style={styles.actions}>
                    <View style={{ flexDirection: 'row', gap: 8 }}>
                        <Button
                            label={t("welcome.button")}
                            IconRight={ChevronRight}
                            styleContainer={{ flex: 1, justifyContent: 'center' }}
                            onPress={handleStart}
                        />
                    </View>
                </View>

            </View>

            <View style={styles.language}>
                <Button
                    label="Português"
                    variant={getButtonVariant(language, 'pt_br')}
                    styleContainer={{ flex: 1, justifyContent: 'center' }}
                    onPress={() => handleChangeLanguage('pt_br')}
                />
                <Button
                    label="English"
                    variant={getButtonVariant(language, 'en_us')}
                    styleContainer={{ flex: 1, justifyContent: 'center' }}
                    onPress={() => handleChangeLanguage('en_us')}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 40,
        justifyContent: 'space-between',
    },
    language: {
        flexDirection: 'row',
        paddingHorizontal: 24,
        top: '50%',
        gap: 8,
        position: "absolute",
    },
    header: {
        paddingTop: 20
    },
    welcome: {
        fontFamily: fontFamily.bold,
        fontSize: 22,
        lineHeight: 34,
        color: colors.gray[700],
        textAlign: 'center'
    },
    title: {
        fontFamily: fontFamily.bold,
        fontSize: 32,
        lineHeight: 50,
        color: colors.purple.base,
        textAlign: 'center'
    },
    description: {
        fontFamily: fontFamily.regular,
        fontSize: 12,
        lineHeight: 16,
        color: colors.gray[500],
        textAlign: 'center'
    },
    actions: {
        alignItems: 'center',
        gap: 16,
        marginBottom: 60,
    },
});
