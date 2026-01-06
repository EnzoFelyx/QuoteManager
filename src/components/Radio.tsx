import { colors, fontFamily } from '@/styles/theme'
import { Check as CheckIcon } from 'lucide-react-native'
import { useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps, View } from 'react-native'

type ButtonVariant = 'default' | 'checked'

type Props = TouchableOpacityProps & {
    label: string
    variant?: ButtonVariant
}

export function Radio({ label, variant = 'default', ...rest }: Props) {

    const [isFocused, setIsFocused] = useState(false)

    const activeColor = isFocused ? colors.purple.base : colors.gray.white

    const borderColor = isFocused ? colors.purple.base : colors.gray[400]

    return (
        <TouchableOpacity style={styles.container}
            onPress={() => { setIsFocused(!isFocused) }}
            {...rest}
        >
            <View
                style={[styles.radio, {
                    backgroundColor: activeColor,
                    borderColor: borderColor,
                }]}
            >

                {isFocused &&
                    <View style={{
                        height: 8,
                        width: 8,
                        borderRadius: 25,
                        backgroundColor: colors.gray.white
                    }} />
                }

            </View>

            <Text style={styles.label}>
                {label}
            </Text>

        </TouchableOpacity >
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    radio: {
        height: 20,
        width: 20,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 25,
        borderWidth: 1,
    },
    label: {
        fontSize: 16,
        lineHeight: 24,
        color: colors.gray[600],
        fontFamily: fontFamily.regular,
    }
})
