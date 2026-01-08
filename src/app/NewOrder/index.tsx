import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { ServiceOrderProps, ServiceProps } from '@/mock/services';
import { generateId, ServiceStorage } from '@/storage/serviceStorage';
import { colors } from '@/styles/theme';
import { useNavigation } from '@react-navigation/native';
import { Check, ChevronLeft, Store } from 'lucide-react-native';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Investment from './components/Investment';
import ModalService from './components/ModalService';
import ServiceList from './components/ServicesList';
import StatusOrder from './components/StatusOrder';
import { styles } from './styles';

/* type NewOrderRouteParams = {
    id: string;
};

type RouteProps = RouteProp<{ Product: NewOrderRouteParams }, "NewOrder">;
 */

export default function NewOrder() {

    const navigation = useNavigation()

    const now = new Date()

    const {
        control,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<ServiceProps>({
        defaultValues: {
            id: generateId(),
            title: '',
            client: '',
            status: 'draft',
            value: 0,
            discount: 0,
            services: [],
            createdAt: now,
            updatedAt: now,
        },
    });

    const services = watch('services');

    async function handleAddOrder(order: ServiceProps) {
        try {
            await ServiceStorage.addService(order)
            navigation.navigate('home', { refresh: true })
            Alert.alert('Sucesso', 'Cotação criada com sucesso')
        } catch (error) {
            console.error(error)
            Alert.alert('Erro', 'Não foi possível criar a cotação')
        }
    }

    function onSubmit(data: ServiceProps) {
        handleAddOrder(data)
    }

    const [showModal, setShowModal] = useState<boolean>(false);
    const [editingService, setEditingService] = useState<ServiceOrderProps | null>(null)

    function handleAddService(service: ServiceOrderProps) {
        const current = watch('services') ?? [];
        setValue('services', [...current, service]);
    }

    function handleUpdateService(service: ServiceOrderProps) {
        const current = watch('services') ?? [];
        setValue(
            'services',
            current.map(item => item.id === service.id ? service : item)
        );
    }

    function handleDeleteService(serviceId: string) {
        const current = watch('services') ?? [];
        setValue(
            'services',
            current.filter(item => item.id !== serviceId)
        );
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

                                <View>
                                    <Controller
                                        control={control}
                                        name="title"
                                        rules={{
                                            required: 'Título é obrigatório',
                                            maxLength: { value: 50, message: 'Máximo 50 caracteres' }
                                        }}
                                        render={({ field: { onChange, onBlur, value } }) => (
                                            <Input
                                                value={value}
                                                onChangeText={onChange}
                                                onBlur={onBlur}
                                                maxLength={50}
                                                placeholder="Título"
                                            />
                                        )}
                                    />
                                    {errors.title && (
                                        <View style={{ paddingLeft: 16, }}>
                                            <Text style={{ color: colors.danger.base }}>
                                                {errors.title.message}
                                            </Text>
                                        </View>
                                    )}
                                </View>

                                <View>
                                    <Controller
                                        control={control}
                                        name="client"
                                        rules={{
                                            required: 'Cliente é obrigatório',
                                            maxLength: { value: 50, message: 'Máximo 50 caracteres' }
                                        }}
                                        render={({ field: { onChange, onBlur, value } }) => (
                                            <Input
                                                value={value}
                                                onChangeText={onChange}
                                                maxLength={50}
                                                onBlur={onBlur}
                                                placeholder="Cliente"
                                            />
                                        )}
                                    />
                                    {errors.client && (
                                        <View style={{ paddingLeft: 16, }}>
                                            <Text style={{ color: colors.danger.base }}>
                                                {errors.client.message}
                                            </Text>
                                        </View>
                                    )}
                                </View>

                            </View>
                        </View>

                        <StatusOrder
                            value={watch('status')}
                            onChange={value => setValue('status', value)}
                        />

                        <ServiceList
                            services={services}
                            onAddService={() => setShowModal(true)}
                            onEditService={(service) => {
                                setEditingService(service)
                                setShowModal(true)
                            }}
                        />

                        <Investment
                            services={services}
                            discount={watch('discount') ?? 0}
                            onChangeDiscount={value => setValue('discount', value)}
                            onTotalChange={value => setValue('value', value)}
                        />
                    </View>

                </ScrollView>

                <ModalService
                    visible={showModal}
                    onClose={() => {
                        setShowModal(false)
                        setEditingService(null)
                    }}
                    onSubmitService={(serviceData: ServiceOrderProps) => {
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
                <Button
                    label='Cancelar'
                    variant='secondary'
                    onPress={() => navigation.goBack()}
                />
                <Button
                    icon={Check}
                    label="Salvar"
                    onPress={handleSubmit(onSubmit)}
                />
            </View>
        </SafeAreaView >
    )
}