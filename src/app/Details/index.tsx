import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { ChevronLeft, ReceiptText } from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Sharing from 'expo-sharing';
import { captureRef } from 'react-native-view-shot';

import Footer from './components/Footer';
import Info from './components/Info';
import Price from './components/Price';
import Services from './components/Services';

import { Status } from '@/components/Status';
import { ServiceProps, servicesMock } from '@/mock/services';
import { colors, fontFamily } from '@/styles/theme';
import { ServiceStorage } from '@/storage/serviceStorage';
import { styles } from './styles';

type ProductRouteParams = {
    id: string;
};

type RouteProps = RouteProp<{ Product: ProductRouteParams }, "Product">;

export default function Details() {

    const route = useRoute<RouteProps>()
    const navigation = useNavigation()

    const [service, setService] = useState<ServiceProps | null>(null)
    const [loading, setLoading] = useState(true)

    const serviceRef = useRef<View>(null)

    function confirmRemove() {
        if (service) {
            Alert.alert("Excluir cotação", "Tem certeza que deseja excluir esta cotação?", [
                { text: "Não", style: 'cancel' },
                { text: "Sim", onPress: () => handleRemove(service.id) }
            ])
        }
    }

    async function handleRemove(id: string) {
        try {
            await ServiceStorage.deleteService(id)
            navigation.navigate('home', { refresh: true })
            Alert.alert("Remover", "Cotação excluída com sucesso")
        } catch (error) {
            console.log(error)
            Alert.alert("Remover", "Não foi possível remover.")
        }
    }

    async function handleDuplicate(id: string) {
        try {
            await ServiceStorage.duplicateService(id)
            navigation.navigate('home', { refresh: true })
            Alert.alert("Duplicar", "Cotação duplicada com sucesso")
        } catch (error) {
            console.log(error)
            Alert.alert("Duplicar", "Não foi possível duplicar.")
        }
    }

    async function saveScreenShot() {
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

    useEffect(() => {
        async function loadService() {
            const data = await ServiceStorage.getService()
            const found = data.find(item => item.id === route.params.id)
            setService(found ?? null)
            setLoading(false)
        }
        loadService()
    }, [route.params.id])

    if (!service || loading) {
        return (
            <SafeAreaView style={styles.containerLoading}>
                <ActivityIndicator size={'small'} color={colors.gray[400]} />
            </SafeAreaView>
        )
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

                        <Info service={service} />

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

                        <Price service={service} />

                    </View>
                </View>
            </ScrollView>
            <Footer
                onRemove={() => confirmRemove()}
                onDuplicate={() => handleDuplicate(service.id)}
                onEdit={() => navigation.navigate("newOrder", { id: service.id, action: 'edit' })}
                onShare={saveScreenShot}
            />
        </SafeAreaView >
    )
}