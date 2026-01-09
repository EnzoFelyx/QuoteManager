import { ServiceOrderProps } from '@/mock/services';
import { colors, fontFamily } from '@/styles/theme';
import { formatCurrency } from '@/utils/MaskMoney';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
    item: ServiceOrderProps
}

export default function Services({ item }: Props) {

    const { t } = useTranslation();

    return (
        <View style={styles.container}>
            <View style={{ flex: 1 }}>
                <Text style={styles.title}>{item.serviceName}</Text>
                <Text style={styles.description}>{item.serviceDescription}</Text>
            </View>
            <View style={styles.totalPrice}>
                <View style={styles.price}>
                    <Text
                        style={styles.brlFormart}>{t('coin')}</Text>
                    <Text style={styles.valueText}>{formatCurrency(item.priceInCents)}</Text>
                </View>
                <Text style={styles.quantity}>Qt: {item.quantity}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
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
    }

})