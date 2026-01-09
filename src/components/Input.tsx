import { fontFamily, colors } from '@/styles/theme';
import { Calendar, LucideIcon } from 'lucide-react-native';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleProp, StyleSheet, Text, TextInput, TextInputProps, View, ViewStyle } from 'react-native';

type Props = Omit<TextInputProps, 'value'> & {
    value?: string;
    icon?: LucideIcon
    danger?: boolean
    money?: boolean
    percent?: boolean
    styleContainer?: StyleProp<ViewStyle>
};

export function Input({
    value,
    icon: Icon,
    danger = false,
    money = false,
    percent = false,
    styleContainer,
    ...rest
}: Props) {

    const [isFocused, setIsFocused] = useState(false)

    const { t } = useTranslation()

    const activeColor = danger
        ? colors.danger.base
        : isFocused
            ? colors.purple.base
            : colors.gray[600]

    const borderColor = danger
        ? colors.danger.base
        : isFocused
            ? colors.purple.base
            : colors.gray[300]

    return (
        <View style={[styles.container, styleContainer, { borderColor }]}>

            {Icon ? (
                <Icon size={20} color={activeColor} />
            ) : null}

            {money &&
                < Text style={[styles.label, { color: activeColor }]}>{t("coin")}</Text>
            }

            <TextInput
                value={value}
                placeholderTextColor={colors.gray[500]}
                cursorColor={colors.purple.base}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                style={styles.input}
                {...rest}
            />
            {percent &&
                <View style={{ position: 'absolute', right: 16 }}>
                    <Text style={[styles.label, { color: activeColor }]}>%</Text>
                </View>
            }
        </View >
    );
}


const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        flexShrink: 1,
        minWidth: 0,
        height: 48,
        borderWidth: 1,
        borderRadius: 30,
        paddingHorizontal: 16,
        backgroundColor: colors.gray[100],
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    input: {
        flex: 1,
        fontSize: 16,
        fontFamily: fontFamily.regular,
        lineHeight: 24,
        color: colors.gray[700],
    },
    label: {
        fontSize: 16,
        fontFamily: fontFamily.bold,
    }
})
