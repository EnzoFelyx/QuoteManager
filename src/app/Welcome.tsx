import { Button } from '@/components/Button';
import React, { useEffect, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { changeLanguage } from '../../i18n/changeLanguage';
import { fontFamily } from '@/styles/fontFamily';
import { colors } from '@/styles/colors';
import { ChevronRight } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { Text } from '@/components/Text';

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

                        <Text theme='secondary' size='xl' style={{ textAlign: 'center' }}>
                            {t("welcome.title")}
                        </Text>
                        <Text theme='secondary' size='2xl' purple style={{ textAlign: 'center' }}>
                            Quote Manager
                        </Text>
                    </View>
                    <View style={{ paddingHorizontal: 16, marginTop: 20 }}>
                        <Text size='xs' style={{ color: colors.gray[500], textAlign: 'center' }}>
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
        backgroundColor: colors.gray.white,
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
    actions: {
        alignItems: 'center',
        gap: 16,
        marginBottom: 60,
    },
});
