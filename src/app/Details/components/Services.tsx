import { Text } from '@/components/Text';
import { ServiceOrderProps } from '@/mock/services';
import { colors } from '@/styles/theme';
import { formatCurrency } from '@/utils/MaskMoney';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

type Props = {
    item: ServiceOrderProps
}

export default function Services({ item }: Props) {

    const { t } = useTranslation();

    return (
        <View style={styles.container}>
            <View style={{ flex: 1 }}>
                <Text theme='secondary'>{item.serviceName}</Text>
                <Text size='xs' style={{ color: colors.gray[500] }}>{item.serviceDescription}</Text>
            </View>
            <View style={styles.totalPrice}>
                <View style={styles.price}>
                    <Text size='xs'>{t('coin')}</Text>
                    <Text theme='secondary' size='md'>{formatCurrency(item.priceInCents)}</Text>
                </View>
                <Text size='xs' style={{ color: colors.gray[600] }}>Qt: {item.quantity}</Text>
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
    totalPrice: {
        alignSelf: 'center',
        alignItems: 'flex-end'
    },
    price: {
        flexDirection: 'row',
        gap: 4,
        alignItems: 'baseline'
    }
})