import { Button } from '@/components/Button';
import { Checked } from '@/components/Checked';
import { Input } from '@/components/Input';
import { Status } from '@/components/Status';
import { colors, fontFamily } from '@/styles/theme';
import { Check, Trash, X } from 'lucide-react-native';
import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
    visible: boolean
    onClose: () => void
}
export default function ModalService({ visible, onClose }: Props) {

    return (
        <Modal
            visible={visible}
            animationType='fade'
            transparent
        >
            <View style={styles.container}>
                <View style={styles.containerContent}>
                    <View style={styles.header}>
                        <Text style={styles.title}>Serviço</Text>
                        <TouchableOpacity
                            style={{ padding: 4 }}
                            onPress={() => onClose()}
                        >
                            <X size={24} color={colors.gray[600]} />
                        </TouchableOpacity>
                    </View>


                    <View style={{ padding: 20, paddingBottom: 32, gap: 12 }}>
                        <Input
                            placeholder='Nome'
                        />
                        <Input
                            placeholder='Descrição'
                            styleContainer={{ height: 120, alignItems: 'baseline', paddingTop: 6 }}

                        />
                        <View style={{ flexDirection: 'row' }}>
                            <Input />
                            <Input />
                        </View>
                    </View>


                    <View style={styles.footer}>
                        <TouchableOpacity activeOpacity={0.5} style={styles.icons}>
                            <Trash color={colors.danger.base} size={24} />
                        </TouchableOpacity>
                        <Button icon={Check} label='Salvar' />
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
    footer: {
        padding: 20,
        paddingBottom: 30,
        gap: 12,
        justifyContent: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        borderTopWidth: 1,
        borderColor: colors.gray[200]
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
    },
})