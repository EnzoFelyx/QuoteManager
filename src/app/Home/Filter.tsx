import { Button } from '@/components/Button';
import { Checked } from '@/components/Checked';
import { Status } from '@/components/Status';
import { colors, fontFamily } from '@/styles/theme';
import { Check, X } from 'lucide-react-native';
import React, { useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
    visible: boolean
    onClose: () => void
}
export default function Filter({ visible, onClose }: Props) {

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
                                    label={<Status variant='draft' />}
                                />
                                <Checked
                                    label={<Status variant='sent' />}
                                />
                                <Checked
                                    label={<Status variant='approved' />}
                                />
                                <Checked
                                    label={<Status variant='declined' />}
                                />
                            </View>
                        </View>
                        <View style={{ gap: 12 }}>
                            <Text style={styles.subtitle}>Ordenação</Text>
                            <View style={{ gap: 12 }}>
                                <Checked
                                    type='radio'
                                    label={<Text style={styles.text}>Mais recente</Text>}
                                />
                                <Checked
                                    type='radio'
                                    label={<Text style={styles.text}>Mais antigo</Text>}
                                />
                                <Checked
                                    type='radio'
                                    label={<Text style={styles.text}>Maior valor</Text>}
                                />
                                <Checked
                                    type='radio'
                                    label={<Text style={styles.text}>Menor valor</Text>}
                                />
                            </View>
                        </View>
                    </View>

                    <View style={styles.footer}>
                        <Button variant='secondary' label='Resetar filtros' />
                        <Button icon={Check} label='Aplicar' />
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
        justifyContent: 'space-between'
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
        paddingBottom: 40,
        gap: 12,
        justifyContent: 'center',
        flexDirection: 'row',
        alignItems: 'center'
    }
})