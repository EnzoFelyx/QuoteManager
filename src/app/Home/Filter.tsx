import { Button } from '@/components/Button';
import { Checked } from '@/components/Checked';
import { Status, StatusVariant } from '@/components/Status';
import { colors, fontFamily } from '@/styles/theme';
import { Check, X } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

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

export default function Filter({ visible, onClose, appliedOrderBy, appliedStatus, onApply }: Props) {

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
                    <View style={styles.header}>
                        <Text style={styles.title}>Filtrar e ordernar</Text>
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
                                <Checked
                                    checked={tempStatus.includes('draft')}
                                    onPress={() => handleToggleStatus('draft')}
                                    label={<Status variant="draft" />}
                                />

                                <Checked
                                    checked={tempStatus.includes('sent')}
                                    onPress={() => handleToggleStatus('sent')}
                                    label={<Status variant="sent" />}
                                />

                                <Checked
                                    checked={tempStatus.includes('approved')}
                                    onPress={() => handleToggleStatus('approved')}
                                    label={<Status variant="approved" />}
                                />

                                <Checked
                                    checked={tempStatus.includes('declined')}
                                    onPress={() => handleToggleStatus('declined')}
                                    label={<Status variant="declined" />}
                                />
                            </View>

                        </View>
                        <View style={{ gap: 12 }}>
                            <Text style={styles.subtitle}>Ordenação</Text>
                            <Checked
                                type="radio"
                                checked={tempOrderBy === 'recent'}
                                onPress={() => handleToggleOrder('recent')}
                                label={<Text style={styles.text}>Mais recente</Text>}
                            />

                            <Checked
                                type="radio"
                                checked={tempOrderBy === 'old'}
                                onPress={() => handleToggleOrder('old')}
                                label={<Text style={styles.text}>Mais antigo</Text>}
                            />

                            <Checked
                                type="radio"
                                checked={tempOrderBy === 'highest'}
                                onPress={() => handleToggleOrder('highest')}
                                label={<Text style={styles.text}>Maior valor</Text>}
                            />

                            <Checked
                                type="radio"
                                checked={tempOrderBy === 'lowest'}
                                onPress={() => handleToggleOrder('lowest')}
                                label={<Text style={styles.text}>Menor valor</Text>}
                            />

                        </View>
                    </View>

                    <View style={styles.footer}>
                        <Button
                            variant="secondary"
                            label="Resetar filtros"
                            onPress={() => {
                                setTempStatus([])
                                setTempOrderBy(null)
                            }}
                        />
                        <Button
                            icon={Check}
                            label="Aplicar"
                            onPress={() => {
                                onApply({
                                    orderBy: tempOrderBy,
                                    status: tempStatus,
                                })
                                onClose()
                            }}
                        />
                    </View>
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
        paddingBottom: 30,
        gap: 12,
        justifyContent: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        borderTopWidth: 1,
        borderColor: colors.gray[200]
    }
})