import { ServiceProps } from '@/mock/services';
import { colors, fontFamily } from '@/styles/theme';
import { formatCurrency } from '@/utils/MaskMoney';
import { Store } from 'lucide-react-native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
    service: ServiceProps
}

type ServiceDiscountParams = {
    price: number
    discount: number
}

export default function Price({ service }: Props) {

    const { t } = useTranslation();

    function discountAmount({ price, discount }: ServiceDiscountParams): number {
        if (discount <= 0) return 0
        return (price * discount) / 100
    }

    return (
        <View style={styles.container}>

            <View style={styles.iconMarket}>
                <Store size={24} color={colors.purple.base} />
            </View>

            <View style={styles.priceContainer}>
                <View>

                    <View style={styles.subtotal}>
                        <Text style={styles.priceSubtitle}>
                            {t('details.price.subtotal')}
                        </Text>
                        <Text style={[styles.oldValue, { textDecorationLine: service.discount ? 'line-through' : 'none' }]}>
                            {t('coin')} {formatCurrency(service.value)}
                        </Text>
                    </View>

                    {!!service?.discount && (
                        <View style={styles.discountContainer}>
                            <View style={styles.discountSubContainer}>
                                <Text style={styles.priceSubtitle}>{t('details.price.discount')}</Text>
                                <View style={styles.discount}>
                                    <Text style={styles.discountText}>{service?.discount}% off</Text>
                                </View>
                            </View>
                            <Text style={styles.discountText}>
                                - {t('coin')} {formatCurrency(discountAmount({ price: service.value, discount: service.discount }))}
                            </Text>
                        </View>
                    )}
                </View>

                <View style={styles.line} />

                <View style={styles.totalContainer}>
                    <Text style={styles.totalTitle}>
                        {t('details.price.total')}
                    </Text>
                    <View style={styles.alignTextTotal}>
                        <Text style={styles.brlPrice}>{t('coin')}</Text>
                        <Text style={styles.toPay}>
                            {service &&
                                formatCurrency(
                                    service.discount
                                        ? service.value -
                                        discountAmount({
                                            price: service.value,
                                            discount: service.discount,
                                        })
                                        : service.value
                                )
                            }
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.gray[100],
        borderWidth: 1,
        borderColor: colors.gray[200],
        borderRadius: 10,
        padding: 16,
        paddingRight: 20,
        flexDirection: 'row',
        gap: 16
    },
    iconMarket: {
        height: 36,
        width: 36,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.purple.light,
        borderRadius: 8,
    },
    priceContainer: {
        flex: 1,
        gap: 8
    },
    oldValue: {
        color: colors.gray[600],
        fontFamily: fontFamily.bold,
        fontSize: 12,
        lineHeight: 16,
    },
    priceSubtitle: {
        color: colors.gray[600],
        fontFamily: fontFamily.regular,
        fontSize: 14,
        lineHeight: 20,
    },
    subtotal: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    discountContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    discountSubContainer: {
        flexDirection: 'row',
        gap: 8,
        justifyContent: 'center'
    },
    discount: {
        backgroundColor: colors.success.light,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 6,
    },
    discountText: {
        color: colors.success.dark,
        fontFamily: fontFamily.bold,
        fontSize: 12,
        lineHeight: 16,
    },
    line: {
        height: 1,
        borderWidth: 1,
        borderColor: colors.gray[200]
    },
    totalContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline'
    },
    totalTitle: {
        fontFamily: fontFamily.bold,
        fontSize: 14,
        lineHeight: 20,
        color: colors.gray[700],
    },
    alignTextTotal: {
        flexDirection: 'row',
        gap: 4,
        alignItems: 'baseline'
    },
    brlPrice: {
        fontSize: 12,
        lineHeight: 16,
        fontFamily: fontFamily.regular,
        color: colors.gray[700]
    },
    toPay: {
        fontSize: 18,
        lineHeight: 26,
        fontFamily: fontFamily.bold,
        color: colors.gray[700]
    }
})