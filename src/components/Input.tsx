import { fontFamily, colors } from '@/styles/theme';
import { Calendar, LucideIcon } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

type Props = Omit<TextInputProps, 'value'> & {
    value?: string;
    icon?: LucideIcon
    danger?: boolean
    money?: boolean
};

export function Input({
    value,
    icon: Icon,
    danger = false,
    money = false,
    ...rest
}: Props) {

    const [isFocused, setIsFocused] = useState(false)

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
        <View style={[styles.container, { borderColor }]}>

            {Icon ? (
                <Icon size={20} color={activeColor} />
            ) : null}

            {money &&
                < Text style={[styles.label, { color: activeColor }]}>R$</Text>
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
        </View >
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        borderWidth: 1,
        borderRadius: 30,
        paddingHorizontal: 16,
        backgroundColor: colors.gray[100],
        height: 48,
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
