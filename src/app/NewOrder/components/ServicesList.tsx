import { Button } from '@/components/Button';
import { colors, fontFamily } from '@/styles/theme';
import { PencilLine, Plus, Receipt } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
    onAddService: () => void
}

export default function ServiceList({ onAddService }: Props) {

    return (
        <View style={styles.container}>

            <View style={styles.infoHeader}>
                <Receipt size={16} color={colors.purple.base} />
                <Text style={styles.infoTitle}>Serviços inclusos</Text>
            </View>

            <View style={styles.containerContent}>
                <View style={styles.containerService}>

                    <View style={{ flex: 1 }}>
                        <Text style={styles.title} numberOfLines={1}>
                            Design de interfaces
                        </Text>
                        <Text style={styles.description} numberOfLines={1}>
                            Criação de wireframes e protótipos de alta fidelidade
                        </Text>
                    </View>

                    <View style={styles.totalPrice}>
                        <View style={styles.price}>
                            <Text
                                style={styles.brlFormart}>R$</Text>
                            <Text style={styles.valueText}>3.847,50</Text>
                        </View>
                        <Text style={styles.quantity}>Qt: 1</Text>
                    </View>

                    <TouchableOpacity style={styles.icon}>
                        <PencilLine size={20} color={colors.purple.base} />
                    </TouchableOpacity>

                </View>

                <View style={styles.containerService}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.title} numberOfLines={1}>
                            Design de interfaces
                        </Text>
                        <Text style={styles.description} numberOfLines={1}>
                            Criação de wireframes e protótipos de alta fidelidade
                        </Text>
                    </View>

                    <View style={styles.totalPrice}>
                        <View style={styles.price}>
                            <Text style={styles.brlFormart}>R$</Text>
                            <Text style={styles.valueText}>3.847,50</Text>
                        </View>
                        <Text style={styles.quantity}>Qt: 1</Text>
                    </View>

                    <TouchableOpacity style={styles.icon}>
                        <PencilLine size={20} color={colors.purple.base} />
                    </TouchableOpacity>
                </View>

                <Button
                    onPress={onAddService}
                    variant='secondary'
                    icon={Plus} label='Adicionar serviço'
                    styleContainer={styles.button}
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        borderWidth: 1,
        borderColor: colors.gray[200],
        borderRadius: 10
    },
    containerContent: {
        padding: 16,
        paddingLeft: 20,
        paddingBottom: 20,
        gap: 20
    },
    infoHeader: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        gap: 8,
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderColor: colors.gray[200]
    },
    infoTitle: {
        fontFamily: fontFamily.regular,
        color: colors.gray[500],
        fontSize: 12,
        lineHeight: 16
    },
    containerService: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 16
    },
    title: {
        fontFamily: fontFamily.bold,
        fontSize: 14,
        lineHeight: 20,
        color: colors.gray[700]
    },
    description: {
        fontFamily: fontFamily.regular,
        fontSize: 12,
        lineHeight: 16,
        color: colors.gray[500]
    },
    totalPrice: {
        alignSelf: 'center',
        alignItems: 'flex-end'
    },
    price: {
        flexDirection: 'row',
        gap: 4,
        alignItems: 'baseline'
    },
    brlFormart: {
        fontFamily: fontFamily.regular,
        fontSize: 12,
        lineHeight: 16,
        color: colors.gray[700]
    },
    valueText: {
        fontFamily: fontFamily.bold,
        fontSize: 16,
        lineHeight: 24,
        color: colors.gray[700]
    },
    quantity: {
        fontFamily: fontFamily.regular,
        fontSize: 12,
        lineHeight: 16,
        color: colors.gray[600]
    },
    icon: {
        paddingVertical: 4,
        paddingHorizontal: 2
    },
    button: {
        alignSelf: 'auto',
        justifyContent: 'center'
    }
})