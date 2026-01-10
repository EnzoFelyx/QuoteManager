import { Button } from '@/components/Button';
import { Text } from '@/components/Text';
import { ServiceOrderProps } from '@/mock/services';
import { colors } from '@/styles/theme';
import { formatCurrency } from '@/utils/MaskMoney';
import { PencilLine, Plus, Receipt } from 'lucide-react-native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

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
                <Text size='xs' style={{ color: colors.gray[500] }}>
                    {t('newOrder.serviceList')}
                </Text>
            </View>

            <View style={styles.containerContent}>
                {services.map((service) => (
                    <View key={service.id} style={styles.containerService}>
                        <View style={{ flex: 1 }}>
                            <Text theme='secondary' numberOfLines={1}>
                                {service.serviceName}
                            </Text>
                            <Text size='xs' style={{ color: colors.gray[500] }} numberOfLines={1}>
                                {service.serviceDescription}
                            </Text>
                        </View>

                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <View style={styles.totalPrice}>
                                <View style={styles.price}>
                                    <Text size='xs'>{t("coin")}</Text>
                                    <Text theme='secondary' size='md'>{formatCurrency(service.priceInCents)}</Text>
                                </View>
                                <Text size='xs' style={{ color: colors.gray[600] }}>Qt: {service.quantity}</Text>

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
    containerService: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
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