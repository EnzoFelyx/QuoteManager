import { Status } from '@/components/Status';
import { servicesMock } from '@/mock/services';
import { colors, fontFamily } from '@/styles/theme';
import { RouteProp, useRoute } from '@react-navigation/native';
import { format } from 'date-fns';
import { ChevronLeft, ReceiptText, Store } from 'lucide-react-native';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Services from './components/Services';
import { formatToBRL } from '@/utils/MaskMoney';

type ProductRouteParams = {
    id: string;
};

type ServiceDiscountParams = {
    price: number
    discount: number
}

type RouteProps = RouteProp<{ Product: ProductRouteParams }, "Product">;

export default function Details() {

    const route = useRoute<RouteProps>()

    const service = servicesMock.find(item => item.id === route.params?.id)

    function discountAmount({ price, discount }: ServiceDiscountParams): number {
        if (discount <= 0) return 0
        return (price * discount) / 100
    }


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.gray.white }}>

            <View style={styles.headerContainer}>
                <View style={styles.goBack}>
                    <TouchableOpacity>
                        <ChevronLeft size={24} color={colors.gray[600]} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>
                        Orçamento #{route.params.id}
                    </Text>
                </View>
                <Status variant='sent' />
            </View>

            <View style={{ padding: 20 }}>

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
                            <Text style={styles.aboutTitle}>Cliente</Text>
                            <Text style={styles.aboutSubTitle}>{service?.client}</Text>
                        </View>
                        <View style={{ flexDirection: 'row', gap: 12 }}>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.aboutTitle}>Criado em</Text>
                                {service && (
                                    <Text style={styles.aboutSubTitle}>
                                        {format(service.createdAt, 'dd/MM/yyyy')}
                                    </Text>
                                )}
                            </View>

                            <View style={{ flex: 1 }}>
                                <Text style={styles.aboutTitle}>Atualizado em</Text>
                                {service && (
                                    <Text style={styles.aboutSubTitle}>
                                        {format(service.updatedAt, 'dd/MM/yyyy')}
                                    </Text>
                                )}
                            </View>

                        </View>
                    </View>
                </View>



                <View style={styles.listContainer}>
                    <View style={styles.listHeader}>
                        <ReceiptText size={20} color={colors.purple.base} />
                        <Text style={{
                            fontSize: 12,
                            lineHeight: 16,
                            fontFamily: fontFamily.regular,
                            color: colors.gray[500]
                        }}>
                            Serviços inclusos
                        </Text>
                    </View>
                    <View style={styles.servicesContainer}>
                        <FlatList
                            data={service?.services}
                            keyExtractor={(_, index) => String(index)}
                            renderItem={({ item }) => (
                                <Services item={item} />
                            )}
                            contentContainerStyle={{ gap: 20 }}
                            scrollEnabled={false}
                        />
                    </View>
                </View>

                <View style={styles.price}>

                    <View style={styles.iconMarket}>
                        <Store size={24} color={colors.purple.base} />
                    </View>

                    <View style={{ flex: 1, gap: 8 }}>
                        <View>
                            {service?.value &&
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                    <Text
                                        style={{
                                            color: colors.gray[600],
                                            fontFamily: fontFamily.regular,
                                            fontSize: 14,
                                            lineHeight: 20,
                                        }}
                                    >Subtotal</Text>
                                    <Text
                                        style={{
                                            color: colors.gray[600],
                                            fontFamily: fontFamily.bold,
                                            fontSize: 12,
                                            lineHeight: 16,
                                            textDecorationLine: 'line-through',
                                        }}
                                    >R$ {formatToBRL(service.value)}</Text>
                                </View>
                            }

                            {service?.discount &&
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', }}>
                                    <View style={{ flexDirection: 'row', gap: 8, justifyContent: 'center' }}>
                                        <Text
                                            style={{
                                                color: colors.gray[600],
                                                fontFamily: fontFamily.regular,
                                                fontSize: 14,
                                                lineHeight: 20,
                                            }}
                                        >Desconto</Text>
                                        <View style={{
                                            backgroundColor: colors.success.light,
                                            paddingHorizontal: 6,
                                            paddingVertical: 2,
                                            borderRadius: 6,
                                        }}>
                                            <Text
                                                style={{
                                                    color: colors.success.dark,
                                                    fontFamily: fontFamily.bold,
                                                    fontSize: 12,
                                                    lineHeight: 16,
                                                }}
                                            >{service?.discount}% off</Text>
                                        </View>
                                    </View>
                                    <Text
                                        style={{
                                            alignSelf: 'center',
                                            color: colors.success.dark,
                                            fontFamily: fontFamily.bold,
                                            fontSize: 12,
                                            lineHeight: 16,
                                        }}>
                                        - R$ {formatToBRL(discountAmount({ price: service.value, discount: service.discount }))}
                                    </Text>
                                </View>
                            }
                        </View>

                        <View style={{ height: 1, borderWidth: 1, borderColor: colors.gray[200] }} />

                        <View style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'baseline'
                        }}>
                            <Text style={{
                                fontFamily: fontFamily.bold,
                                fontSize: 14,
                                lineHeight: 20,
                                color: colors.gray[700],
                            }}>Investimento total</Text>
                            <View style={{ flexDirection: 'row', gap: 4, alignItems: 'baseline' }}>
                                <Text
                                    style={{
                                        fontSize: 12,
                                        lineHeight: 16,
                                        fontFamily: fontFamily.regular,
                                        color: colors.gray[700]
                                    }}>
                                    R$
                                </Text>
                                <Text
                                    style={{
                                        fontSize: 18,
                                        lineHeight: 26,
                                        fontFamily: fontFamily.bold,
                                        color: colors.gray[700]
                                    }}>
                                    {service &&
                                        formatToBRL(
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



            </View>
        </SafeAreaView >
    )
}

const styles = StyleSheet.create({

    headerContainer: {
        padding: 20,
        justifyContent: 'space-between',
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderColor: colors.gray[200]
    },
    goBack: {
        flexDirection: 'row',
        gap: 16
    },
    headerTitle: {
        fontSize: 14,
        lineHeight: 20,
        fontFamily: fontFamily.bold,
        color: colors.gray[700]
    },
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
    },
    listContainer: {
        marginTop: 20,
        borderWidth: 1,
        borderColor: colors.gray[200],
        borderRadius: 10,
        marginBottom: 8,
    },
    listHeader: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: 'row',
        gap: 8,
        borderBottomWidth: 1,
        borderColor: colors.gray[200]
    },
    servicesContainer: {
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    price: {
        backgroundColor: colors.gray[100],
        borderWidth: 1,
        borderColor: colors.gray[200],
        borderRadius: 10,
        padding: 16,
        paddingRight: 20,
        flexDirection: 'row',
        gap: 16
    }
})