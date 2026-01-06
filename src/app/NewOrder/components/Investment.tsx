import { Input } from '@/components/Input';
import { colors, fontFamily } from '@/styles/theme';
import { CreditCard } from 'lucide-react-native';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Investment() {

    const [discount, setDiscount] = useState<number>(0);

    return (
        <View style={styles.container}>
            <View style={styles.infoHeader}>
                <CreditCard size={16} color={colors.purple.base} />
                <Text style={styles.infoTitle}>Investimentos</Text>
            </View>

            <View style={styles.containerContant}>
                <View style={styles.subtotal}>
                    <Text>Subtotal</Text>
                    <View style={styles.subtotalItens}>
                        <Text>8 itens</Text>
                        <Text>R$ 3.847.50</Text>
                    </View>
                </View>

                <View style={styles.discountContainer}>
                    <View style={styles.discount}>
                        <Text>Desconto</Text>
                        <View style={{ flexDirection: 'row' }}>
                            <Input
                               /*  value={String(discount)}
                                onChangeText={(text) => {
                                    const numericValue = Number(text.replace(/\D/g, ''))
                                    setDiscount(numericValue)
                                }} */
                                percent
                                maxLength={2}
                                style={styles.input}
                                styleContainer={{ height: 40, maxWidth: 80, }}
                            />

                        </View>
                    </View>
                    <Text>- R$ 200,00</Text>
                </View>
            </View>

            <View style={styles.totalPrice}>
                <Text>Valor total</Text>
                <View>
                    {
                        <Text>R$ 4.050,00</Text>
                    }
                    <Text>R$ 3.847,50</Text>
                </View>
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
    containerContant: {
        padding: 16,
        paddingLeft: 20,
        gap: 12,
        borderBottomWidth: 1,
        borderColor: colors.gray[200]
    },
    subtotal: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    subtotalItens: {
        flexDirection: 'row',
        gap: 12
    },
    discountContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    discount: {
        flexDirection: 'row',
        gap: 12,
        alignItems: 'center'
    },
    input: {
        flex: 1,
        fontSize: 16,
        lineHeight: 24,
        fontFamily: fontFamily.regular,
        color: colors.gray[700],
        top: 3
    },
    totalPrice: {
        paddingHorizontal: 20,
        paddingVertical: 16,
        justifyContent: 'space-between',
        flexDirection: 'row',
        backgroundColor: colors.gray[100],
        alignItems: 'center'
    }
})