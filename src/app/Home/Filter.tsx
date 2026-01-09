import { Button } from '@/components/Button';
import { Checked } from '@/components/Checked';
import { Status, StatusVariant } from '@/components/Status';
import { colors, fontFamily } from '@/styles/theme';
import { Check, X } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
    visible: boolean
    onClose: () => void
    appliedOrderBy: OrderBy
    appliedStatus: StatusVariant[]
    onApply: (data: {
        orderBy: OrderBy
        status: StatusVariant[]
    }) => void
}

type OrderBy = | 'recent' | 'old' | 'highest' | 'lowest' | null

const STATUS_OPTIONS: StatusVariant[] = [
    'draft',
    'sent',
    'approved',
    'declined',
];

const ORDER_OPTIONS: { value: Exclude<OrderBy, null> }[] = [
    { value: 'highest' },
    { value: 'lowest' },
    { value: 'recent' },
    { value: 'old' },
];

export default function Filter({ visible, onClose, appliedOrderBy, appliedStatus, onApply }: Props) {

    const { t } = useTranslation();

    const [tempOrderBy, setTempOrderBy] = useState<OrderBy>(appliedOrderBy)
    const [tempStatus, setTempStatus] = useState<StatusVariant[]>(appliedStatus)

    function handleToggleOrder(value: Exclude<OrderBy, null>) {
        setTempOrderBy(prev => (prev === value ? null : value))
    }

    function handleToggleStatus(status: StatusVariant) {
        setTempStatus(prev =>
            prev.includes(status)
                ? prev.filter(item => item !== status)
                : [...prev, status]
        )
    }

    function handleReset() {
        setTempStatus([]);
        setTempOrderBy('highest');
    }

    useEffect(() => {
        if (visible) {
            setTempOrderBy(appliedOrderBy)
            setTempStatus(appliedStatus)
        }
    }, [visible, appliedOrderBy, appliedStatus])

    return (
        <Modal
            visible={visible}
            animationType='fade'
            transparent
        >
            <View style={styles.container}>
                <View style={styles.containerContent}>
                    <SafeAreaView>
                        <View style={styles.header}>
                            <Text style={styles.title}>
                                {t('home.filter.header')}
                            </Text>
                            <TouchableOpacity
                                style={{ padding: 4 }}
                                onPress={() => onClose()}
                            >
                                <X size={24} color={colors.gray[600]} />
                            </TouchableOpacity>
                        </View>

                        <View style={{ padding: 20, gap: 20 }}>
                            <View style={{ gap: 16 }}>
                                <Text style={styles.subtitle}>Status</Text>
                                <View style={{ gap: 12 }}>
                                    {STATUS_OPTIONS.map(status => (
                                        <Checked
                                            key={status}
                                            checked={tempStatus.includes(status)}
                                            onPress={() => handleToggleStatus(status)}
                                            label={<Status variant={status} />}
                                        />
                                    ))}
                                </View>

                            </View>
                            <View style={{ gap: 12 }}>
                                <Text style={styles.subtitle}>
                                    {t('home.filter.order')}
                                </Text>
                                {ORDER_OPTIONS.map(option => (
                                    <Checked
                                        key={option.value}
                                        type="radio"
                                        checked={tempOrderBy === option.value}
                                        onPress={() => handleToggleOrder(option.value)}
                                        label={
                                            <Text style={styles.text}>
                                                {t(`sort.${option.value}`)}
                                            </Text>
                                        }
                                    />
                                ))}
                            </View>
                        </View>

                        <View style={styles.footer}>
                            <Button
                                variant="secondary"
                                label={t("button.reset")}
                                onPress={handleReset}
                            />
                            <Button
                                icon={Check}
                                label={t("button.apply")}
                                onPress={() => {
                                    onApply({
                                        orderBy: tempOrderBy,
                                        status: tempStatus,
                                    })
                                    onClose()
                                }}
                            />
                        </View>
                    </SafeAreaView>
                </View>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: "rgba(0,0,0,0.3)"
    },
    containerContent: {
        backgroundColor: colors.gray.white,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16
    },
    header: {
        padding: 20,
        flexDirection: 'row',
        gap: 16,
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderColor: colors.gray[200]
    },
    title: {
        fontSize: 14,
        lineHeight: 20,
        fontFamily: fontFamily.bold,
        color: colors.gray[700]
    },
    subtitle: {
        fontFamily: fontFamily.regular,
        fontSize: 12,
        lineHeight: 16,
        color: colors.gray[500]
    },
    text: {
        fontSize: 16,
        fontFamily: fontFamily.regular,
        lineHeight: 24,
        color: colors.gray[600]
    },
    footer: {
        padding: 20,
        gap: 12,
        justifyContent: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        borderTopWidth: 1,
        borderColor: colors.gray[200]
    }
})