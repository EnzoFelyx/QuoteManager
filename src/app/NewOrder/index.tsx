import { Button } from '@/components/Button';
import { Checked } from '@/components/Checked';
import { Input } from '@/components/Input';
import { Status } from '@/components/Status';
import { colors, fontFamily } from '@/styles/theme';
import { useNavigation } from '@react-navigation/native';
import { Check, ChevronLeft, CreditCard, PencilLine, Plus, Receipt, Store, Tag } from 'lucide-react-native';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Services from '../Details/components/Services';
import Investment from './components/Investment';
import ServiceList from './components/ServicesList';
import StatusOrder from './components/StatusOrder';
import ModalService, { ServiceFormData } from './components/ModalService';

/* type NewOrderRouteParams = {
    id: string;
};

type RouteProps = RouteProp<{ Product: NewOrderRouteParams }, "NewOrder">;
 */

export default function NewOrder() {

    const navigation = useNavigation()

    const [orderTitle, setOrderTitle] = useState<string>('');
    const [orderClient, setOrderClient] = useState<string>('');

    const [showModal, setShowModal] = useState<boolean>(false);
    const [serviceList, setServicesList] = useState<ServiceFormData[]>([])

    const [editingService, setEditingService] = useState<ServiceFormData | null>(null)

    function handleAddService(service: ServiceFormData) {
        setServicesList(prev => [...prev, service])
    }

    function handleUpdateService(service: ServiceFormData) {
        setServicesList(prev =>
            prev.map(item =>
                item.id === service.id ? service : item
            )
        )
    }

    function handleDeleteService(serviceId: string) {
        setServicesList(prev => prev.filter(item => item.id !== serviceId))
        setEditingService(null)
        setShowModal(false)
    }

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
            >
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 100 }}
                >
                    <View style={styles.headerContainer}>
                        <View style={styles.goBack}>
                            <TouchableOpacity activeOpacity={0.6} onPress={() => navigation.goBack()}>
                                <ChevronLeft size={24} color={colors.gray[600]} />
                            </TouchableOpacity>
                            <Text style={styles.headerTitle}>Orçamento</Text>
                        </View>
                    </View>

                    <View style={styles.containerContent}>

                        <View style={styles.containerInfo}>
                            <View style={styles.infoHeader}>
                                <Store size={16} color={colors.purple.base} />
                                <Text style={styles.infoTitle}>Informações gerais</Text>
                            </View>
                            <View style={styles.input}>
                                <Input
                                    value={orderTitle}
                                    placeholder='Título'
                                    onChangeText={setOrderTitle}
                                />
                                <Input
                                    value={orderClient}
                                    placeholder='Cliente'
                                    onChangeText={setOrderClient}
                                />
                            </View>
                        </View>

                        <StatusOrder />

                        <ServiceList
                            services={serviceList}
                            onAddService={() => setShowModal(true)}
                            onEditService={(service) => {
                                setEditingService(service)
                                setShowModal(true)
                            }}
                        />

                        <Investment
                            services={serviceList}
                        />
                    </View>

                </ScrollView>

                <ModalService
                    visible={showModal}
                    onClose={() => {
                        setShowModal(false)
                        setEditingService(null)
                    }}
                    onSubmitService={(serviceData: ServiceFormData) => {
                        if (editingService) {
                            handleUpdateService(serviceData)
                        } else {
                            handleAddService(serviceData)
                        }
                    }}
                    editingService={editingService}
                    onDeleteService={handleDeleteService}
                />
            </KeyboardAvoidingView>
            <View style={styles.footer}>
                <Button label='Cancelar' variant='secondary' />
                <Button icon={Check} label='Salvar' />
            </View>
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
    containerInfo: {
        borderWidth: 1,
        borderColor: colors.gray[200],
        borderRadius: 10
    },
    headerTitle: {
        fontSize: 14,
        lineHeight: 20,
        fontFamily: fontFamily.bold,
        color: colors.gray[700]
    },
    containerContent: {
        padding: 20,
        gap: 20
    },
    infoContainer: {
        borderWidth: 1,
        borderColor: colors.gray[200],
        borderRadius: 10,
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
    input: {
        padding: 16,
        gap: 12
    },
    footer: {
        position: 'absolute',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 12,
        width: '100%',
        padding: 20,
        paddingBottom: 30,
        borderTopWidth: 1,
        borderColor: colors.gray[200],
        backgroundColor: colors.gray.white,
        bottom: 10,
    }
})