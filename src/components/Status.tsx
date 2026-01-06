import { colors, fontFamily } from '@/styles/theme'
import { StyleSheet, Text, View } from 'react-native'

export type StatusVariant = 'sent' | 'draft' | 'approved' | 'declined'

type Props = {
    variant?: StatusVariant
}

export function Status({ variant = 'sent' }: Props) {

    const VariantStatus = {
        sent: {
            Text: 'Enviado',
            backgroundColor: colors.info.light,
            dotColor: colors.info.base,
            TextColor: colors.info.dark,
        },
        draft: {
            Text: 'Rascunho',
            backgroundColor: colors.gray[300],
            dotColor: colors.gray[400],
            TextColor: colors.gray[500],
        },
        approved: {
            Text: 'Aprovado',
            backgroundColor: colors.success.light,
            dotColor: colors.success.base,
            TextColor: colors.success.dark,
        },
        declined: {
            Text: 'Recusado',
            backgroundColor: colors.danger.light,
            dotColor: colors.danger.base,
            TextColor: colors.danger.dark,
        },
    }[variant]

    return (
        <View style={[styles.container, { backgroundColor: VariantStatus.backgroundColor }]}>

            <View
                style={[styles.dot, { backgroundColor: VariantStatus.dotColor }]}
            />
            <Text
                style={[styles.label, { color: VariantStatus.TextColor }]}>
                {VariantStatus.Text}
            </Text>
        </View >
    )
}

const styles = StyleSheet.create({
    container: {
        borderRadius: 6,
        paddingHorizontal: 8,
        height: 25,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    label: {
        fontSize: 12,
        lineHeight: 18,
        fontFamily: fontFamily.bold,
    }
})
