import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { ChevronLeft, ReceiptText } from 'lucide-react-native';
import React, { useRef } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Sharing from 'expo-sharing';
import { captureRef } from 'react-native-view-shot';

import Footer from './components/Footer';
import Info from './components/Info';
import Price from './components/Price';
import Services from './components/Services';

import { Status } from '@/components/Status';
import { servicesMock } from '@/mock/services';
import { colors, fontFamily } from '@/styles/theme';

type ProductRouteParams = {
    id: string;
};

type RouteProps = RouteProp<{ Product: ProductRouteParams }, "Product">;

export default function Details() {

    const route = useRoute<RouteProps>()
    const navigation = useNavigation()

    const service = servicesMock.find(item => item.id === route.params?.id)

    const serviceRef = useRef<View>(null)


    async function save() {
        try {
            const uri = await captureRef(serviceRef.current!, {
                format: 'png',
                quality: 1,
                result: 'tmpfile',
            })
            if (!(await Sharing.isAvailableAsync())) {
                console.log('Sharing não disponível')
                return
            }
            await Sharing.shareAsync(uri, {
                mimeType: 'image/png',
                dialogTitle: 'Compartilhar orçamento',
            })
        } catch (error) {
            console.log('Erro ao compartilhar:', error)
        }
    }


    return (
        <SafeAreaView style={styles.container}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 100 }}
            >
                <View style={styles.headerContainer}>
                    <View style={styles.goBack}>
                        <TouchableOpacity activeOpacity={0.6} onPress={() => navigation.goBack()}>
                            <ChevronLeft size={24} color={colors.gray[600]} />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>
                            Orçamento  #{route.params.id}
                        </Text>
                    </View>
                    <Status variant={service?.status} />
                </View>

                <View ref={serviceRef} collapsable={false} style={{ backgroundColor: colors.gray.white }}>
                    <View style={{ padding: 20 }}>

                        {service &&
                            <Info service={service} />
                        }

                        <View style={styles.listContainer}>
                            <View style={styles.listHeader}>
                                <ReceiptText size={20} color={colors.purple.base} />
                                <Text style={styles.serviceSubtitle}>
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

                        {service &&
                            <Price service={service} />
                        }

                    </View>
                </View>
            </ScrollView>
            <Footer onShare={save} />
        </SafeAreaView >
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.gray.white
    },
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
    serviceSubtitle: {
        fontSize: 12,
        lineHeight: 16,
        fontFamily: fontFamily.regular,
        color: colors.gray[500]
    }
})