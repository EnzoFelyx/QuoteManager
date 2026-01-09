import { ServiceProps } from '@/mock/services';
import { colors, fontFamily } from '@/styles/theme';
import { format } from 'date-fns';
import { Store } from 'lucide-react-native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
    service: ServiceProps
}

export default function Info({ service }: Props) {

    const { t } = useTranslation();

    return (
        <View style={styles.content}>
            <View style={[styles.infoContainer]}>
                <View style={styles.iconMarket}>
                    <Store size={24} color={colors.purple.base} />
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={styles.serviceTitle}>
                        {service?.title}
                    </Text>
                </View>
            </View>
            <View style={styles.about}>
                <View>
                    <Text style={styles.aboutTitle}>{t('details.info.client')}</Text>
                    <Text style={styles.aboutSubTitle}>{service?.client}</Text>
                </View>
                <View style={{ flexDirection: 'row', gap: 12 }}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.aboutTitle}>{t('details.info.createdAt')}</Text>
                        {service && (
                            <Text style={styles.aboutSubTitle}>
                                {format(service.createdAt, 'dd/MM/yyyy')}
                            </Text>
                        )}
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.aboutTitle}>{t('details.info.updatedAt')}</Text>
                        {service && (
                            <Text style={styles.aboutSubTitle}>
                                {format(service.updatedAt, 'dd/MM/yyyy')}
                            </Text>
                        )}
                    </View>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({

    content: {
        backgroundColor: colors.gray[100],
        borderRadius: 10,
        borderWidth: 1,
        borderColor: colors.gray[200]
    },
    infoContainer: {
        padding: 16,
        gap: 12,
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderColor: colors.gray[200]
    },
    iconMarket: {
        height: 36,
        width: 36,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.purple.light,
        borderRadius: 8,
    },
    serviceTitle: {
        fontSize: 18,
        lineHeight: 26,
        fontFamily: fontFamily.bold,
        color: colors.gray[700]
    },
    about: {
        paddingHorizontal: 20,
        paddingVertical: 16,
        gap: 12
    },
    aboutTitle: {
        fontFamily: fontFamily.regular,
        fontSize: 12,
        lineHeight: 16,
        color: colors.gray[600]
    },
    aboutSubTitle: {
        fontFamily: fontFamily.regular,
        fontSize: 14,
        lineHeight: 20,
        color: colors.gray[700]
    }
})