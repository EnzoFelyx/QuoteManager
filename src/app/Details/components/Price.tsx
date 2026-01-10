import { Text } from '@/components/Text';
import { ServiceProps } from '@/mock/services';
import { colors } from '@/styles/theme';
import { formatCurrency } from '@/utils/MaskMoney';
import { Store } from 'lucide-react-native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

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
                        <Text style={{ color: colors.gray[600] }}>
                            {t('details.price.subtotal')}
                        </Text>
                        <Text
                            size='xs'
                            theme='secondary'
                            style={{ textDecorationLine: service.discount ? 'line-through' : 'none', color: colors.gray[600] }}
                        >
                            {t('coin')} {formatCurrency(service.value)}
                        </Text>
                    </View>

                    {!!service?.discount && (
                        <View style={styles.discountContainer}>
                            <View style={styles.discountSubContainer}>
                                <Text style={{ color: colors.gray[600], }}>{t('details.price.discount')}</Text>
                                <View style={styles.discount}>
                                    <Text theme='secondary' size='xs' success >{service?.discount}% off</Text>
                                </View>
                            </View>
                            <Text theme='secondary' size='xs' success>
                                - {t('coin')} {formatCurrency(discountAmount({ price: service.value, discount: service.discount }))}
                            </Text>
                        </View>
                    )}
                </View>

                <View style={styles.line} />

                <View style={styles.totalContainer}>
                    <Text theme='secondary'>
                        {t('details.price.total')}
                    </Text>
                    <View style={styles.alignTextTotal}>
                        <Text size='xs'>{t('coin')}</Text>
                        <Text theme='secondary' size='lg'>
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
        </View >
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
    alignTextTotal: {
        flexDirection: 'row',
        gap: 4,
        alignItems: 'baseline'
    }
})