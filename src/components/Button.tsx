import { colors, fontFamily } from '@/styles/theme'
import { LucideIcon } from 'lucide-react-native'
import { StyleProp, StyleSheet, Text, TouchableOpacity, TouchableOpacityProps, ViewStyle } from 'react-native'

type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'danger'

type Props = TouchableOpacityProps & {
    label: string
    icon?: LucideIcon
    IconRight?: LucideIcon
    variant?: ButtonVariant
    styleContainer?: StyleProp<ViewStyle>
}

export function Button({
    label,
    icon: Icon,
    IconRight,
    variant = 'primary',
    styleContainer,
    ...rest
}: Props) {
    const colorsVariant = {
        primary: {
            backgroundColor: colors.purple.base,
            borderColor: colors.purple.base,
            contentColor: colors.gray.white,
        },
        secondary: {
            backgroundColor: colors.gray[100],
            borderColor: colors.gray[300],
            contentColor: colors.purple.base,
        },
        tertiary: {
            backgroundColor: colors.gray[100],
            borderColor: colors.purple.base,
            contentColor: colors.purple.base,
        },
        danger: {
            backgroundColor: colors.gray[100],
            borderColor: colors.gray[300],
            contentColor: colors.danger.base,
        },
    }[variant]

    return (
        <TouchableOpacity
            activeOpacity={0.5}
            style={[styles.container, styleContainer, {
                backgroundColor: colorsVariant.backgroundColor,
                borderColor: colorsVariant.borderColor,
            }]}
            {...rest}
        >
            {Icon ? (
                <Icon size={20} color={colorsVariant.contentColor} />
            ) : null}


            <Text
                style={[styles.label, { color: colorsVariant.contentColor }]}>
                {label}
            </Text>

            {IconRight ? (
                <IconRight size={20} color={colorsVariant.contentColor} />
            ) : null}


        </TouchableOpacity >
    )
}

const styles = StyleSheet.create({
    container: {
        alignSelf: 'flex-start',
        borderWidth: 1,
        borderRadius: 30,
        paddingHorizontal: 16,
        height: 48,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    label: {
        fontSize: 14,
        lineHeight: 20,
        fontFamily: fontFamily.bold,
    }
})
