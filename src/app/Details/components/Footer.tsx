import { Button } from '@/components/Button';
import { colors } from '@/styles/theme';
import { Copy, Navigation, PencilLine, Trash } from 'lucide-react-native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

type Props = {
    onRemove: () => void
    onDuplicate: () => void
    onEdit: () => void
    onShare: () => void
}

export default function Footer({ onRemove, onDuplicate, onShare, onEdit }: Props) {

    const { t } = useTranslation()

    return (
        <View style={styles.container}>
            <View style={styles.options}>
                <TouchableOpacity
                    activeOpacity={0.5}
                    style={styles.icons}
                    onPress={onRemove}
                >
                    <Trash color={colors.danger.base} size={24} />
                </TouchableOpacity>

                <TouchableOpacity
                    activeOpacity={0.5}
                    style={styles.icons}
                    onPress={onDuplicate}
                >
                    <Copy color={colors.purple.base} size={22} />
                </TouchableOpacity>

                <TouchableOpacity
                    activeOpacity={0.5}
                    style={styles.icons}
                    onPress={onEdit}
                >
                    <PencilLine color={colors.purple.base} size={24} />
                </TouchableOpacity>
            </View>
            <Button
                icon={Navigation}
                label={t("button.share")}
                onPress={onShare} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        padding: 20,
        borderTopWidth: 1,
        borderColor: colors.gray[200],
        position: 'absolute',
        backgroundColor: colors.gray.white,
        bottom: 0,
    },
    options: {
        flexDirection: 'row',
        gap: 8
    },
    icons: {
        backgroundColor: colors.gray[100],
        borderWidth: 1,
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 30,
        borderColor: colors.gray[300]
    }

})