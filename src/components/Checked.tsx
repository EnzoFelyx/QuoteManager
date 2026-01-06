import { colors, fontFamily } from '@/styles/theme'
import { Check as CheckIcon } from 'lucide-react-native'
import { useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps, View } from 'react-native'

type Props = TouchableOpacityProps & {
    label: React.ReactNode
    type?: 'check' | 'radio'

}

export function Checked({ label, type = 'check', ...rest }: Props) {

    const [checked, setChecked] = useState(false)

    const activeColor = checked ? colors.purple.base : colors.gray.white

    const borderColor = checked ? colors.purple.base : colors.gray[400]

    return (
        <TouchableOpacity
            activeOpacity={0.4}
            style={styles.container}
            onPress={() => setChecked(prev => !prev)}
            {...rest}
        >
            <View
                style={[styles.check, {
                    borderRadius: type === 'radio' ? 25 : 6,
                    backgroundColor: activeColor,
                    borderColor: borderColor,
                }]}
            >

                {checked && type === 'check' && (
                    <CheckIcon size={16} color={colors.gray.white} />
                )}

                {checked && type === 'radio' && (
                    <View
                        style={{
                            height: 8,
                            width: 8,
                            borderRadius: 25,
                            backgroundColor: colors.gray.white,
                        }}
                    />
                )}
            </View>

            {label}

        </TouchableOpacity >
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    check: {
        height: 20,
        width: 20,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
    }
})
