import { Button } from '@/components/Button';
import { ServiceOrderProps, ServiceProps } from '@/mock/services';
import { colors, fontFamily } from '@/styles/theme';
import { PencilLine, Plus, Receipt } from 'lucide-react-native';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { formatCurrency } from '@/utils/MaskMoney';
import { useTranslation } from 'react-i18next';

type Props = {
    services: ServiceOrderProps[]
    onAddService: () => void
    onEditService: (service: ServiceOrderProps) => void
    onRemoveService?: (id: string) => void
}

export default function ServiceList({ services, onAddService, onEditService }: Props) {

    const { t } = useTranslation()

    return (
        <View style={styles.container}>

            <View style={styles.infoHeader}>
                <Receipt size={16} color={colors.purple.base} />
                <Text style={styles.infoTitle}>
                    {t('newOrder.serviceList')}
                </Text>
            </View>

            <View style={styles.containerContent}>
                {services.map((service) => (
                    <View key={service.id} style={styles.containerService}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.title} numberOfLines={1}>
                                {service.serviceName}
                            </Text>
                            <Text style={styles.description} numberOfLines={1}>
                                {service.serviceDescription}
                            </Text>
                        </View>

                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <View style={styles.totalPrice}>
                                <View style={styles.price}>
                                    <Text
                                        style={styles.brlFormart}>{t("coin")}</Text>
                                    <Text style={styles.valueText}>{formatCurrency(service.priceInCents)}</Text>
                                </View>
                                <Text style={styles.quantity}>Qt: {service.quantity}</Text>

                            </View>
                            <TouchableOpacity style={styles.icon} onPress={() => onEditService(service)}>
                                <PencilLine size={20} color={colors.purple.base} />
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}
                <Button
                    onPress={onAddService}
                    variant='secondary'
                    icon={Plus}
                    label={t("button.add")}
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
        width: 40,
        height: 50,
        alignItems: 'flex-end',
        justifyContent: 'center',
        paddingRight: 4,
    },
    button: {
        alignSelf: 'auto',
        justifyContent: 'center'
    }
})