import { Input } from '@/components/Input';
import { ServiceOrderProps } from '@/mock/services';
import { colors, fontFamily } from '@/styles/theme';
import { calcDiscount, formatCurrency } from '@/utils/MaskMoney';
import { CreditCard } from 'lucide-react-native';
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
    services: ServiceOrderProps[];
    discount: number;
    onChangeDiscount: (value: number) => void;
    onTotalChange: (value: number) => void;
    onFocusDiscount?: () => void;
};


export default function Investment({ services, discount, onChangeDiscount, onTotalChange, onFocusDiscount }: Props) {

    const { t } = useTranslation()
    const discountValue = discount || 0;

    const totalItems = services.reduce((acc, service) => acc + service.quantity, 0)

    const totalPriceCents = services.reduce(
        (acc, s) => acc + s.priceInCents * s.quantity,
        0
    );

    useEffect(() => {
        onTotalChange(Math.max(0, totalPriceCents));
    }, [totalPriceCents]);

    return (
        <View style={styles.container}>
            <View style={styles.infoHeader}>
                <CreditCard size={16} color={colors.purple.base} />
                <Text style={styles.infoTitle}>
                    {t('newOrder.investment.header')}
                </Text>
            </View>

            <View style={styles.containerContant}>
                <View style={styles.subtotal}>
                    <Text>Subtotal</Text>
                    <View style={styles.subtotalItens}>
                        <Text style={styles.countItens}>{totalItems} itens</Text>
                        <Text style={styles.totalPriceValue}>{t("coin")} {formatCurrency(totalPriceCents)}</Text>
                    </View>
                </View>

                <View style={styles.discountContainer}>
                    <View style={styles.discount}>
                        <Text>{t('newOrder.investment.discount')}</Text>
                        <View style={{ flexDirection: 'row' }}>
                            <Input
                                value={String(discount)}
                                keyboardType="number-pad"
                                maxLength={2}
                                onChangeText={text => {
                                    const value = Math.max(0, Math.min(100, Number(text) || 0));
                                    onChangeDiscount(value);
                                }}
                                percent
                                onFocus={onFocusDiscount}
                                style={styles.inputDiscount}
                                styleContainer={{ height: 40, maxWidth: 80 }}
                            />
                        </View>
                    </View>
                    {discountValue > 0 && services.length > 0 && (
                        <Text style={styles.discountPrice}>- {t("coin")} {formatCurrency(calcDiscount(totalPriceCents, discountValue))}</Text>
                    )}
                </View>
            </View>

            <View style={styles.totalPrice}>
                <Text style={[styles.totalPriceValue, { fontFamily: fontFamily.bold }]}>
                    {t('newOrder.investment.price')}
                </Text>
                <View style={{ alignItems: 'flex-end' }}>
                    {discountValue > 0 && services.length > 0 && (
                        <Text style={[styles.infoTitle, { textDecorationLine: 'line-through' }]}>
                            {t("coin")} {formatCurrency(totalPriceCents)}
                        </Text>
                    )}
                    <View style={{ flexDirection: 'row', gap: 4, alignItems: 'baseline' }}>
                        <Text style={[styles.countItens, { color: colors.gray[700] }]}>{t("coin")}</Text>
                        <Text style={styles.finalPrice}>
                            {formatCurrency(totalPriceCents - calcDiscount(totalPriceCents, discountValue))}
                        </Text>
                    </View>
                </View>
            </View>
        </View >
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
        gap: 12,
        alignItems: 'baseline'
    },
    discountContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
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
        top: 3,
        height: '100%',
    },
    totalPrice: {
        paddingHorizontal: 20,
        paddingVertical: 16,
        justifyContent: 'space-between',
        flexDirection: 'row',
        backgroundColor: colors.gray[100],
        alignItems: 'center'
    },
    countItens: {
        fontSize: 12,
        lineHeight: 16,
        fontFamily: fontFamily.regular,
        color: colors.gray[600],
    },
    inputDiscount: {
        flex: 1,
        fontSize: 16,
        lineHeight: 15,
        fontFamily: fontFamily.regular,
        color: colors.gray[700],
        height: '100%',
    },
    discountPrice: {
        fontSize: 14,
        lineHeight: 20,
        fontFamily: fontFamily.regular,
        color: colors.danger.base
    },
    totalPriceValue: {
        fontSize: 14,
        lineHeight: 20,
        fontFamily: fontFamily.regular,
        color: colors.gray[700],
    },
    finalPrice: {
        fontSize: 18,
        lineHeight: 24,
        fontFamily: fontFamily.bold,
        color: colors.gray[700]
    }
})