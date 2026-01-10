import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Text } from '@/components/Text';
import { ServiceOrderProps, ServiceProps } from '@/mock/services';
import { generateId, ServiceStorage } from '@/storage/serviceStorage';
import { colors } from '@/styles/theme';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { Check, ChevronLeft, Store } from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Keyboard, ScrollView, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Investment from './components/Investment';
import ModalService from './components/ModalService';
import ServiceList from './components/ServicesList';
import StatusOrder from './components/StatusOrder';
import { styles } from './styles';

type NewOrderRouteParams = {
    id?: string;
    action?: string;
};

type RouteProps = RouteProp<{ NewOrder: NewOrderRouteParams }, "NewOrder">;

export default function NewOrder() {

    const navigation = useNavigation()
    const route = useRoute<RouteProps>()

    const { t } = useTranslation()

    const now = new Date()

    const [loading, setLoading] = useState(true)

    const { control, handleSubmit, setValue, watch, formState: { errors }, } = useForm<ServiceProps>({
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

    const [showModal, setShowModal] = useState<boolean>(false);
    const [editingService, setEditingService] = useState<ServiceOrderProps | null>(null)

    const [keyboardHeight, setKeyboardHeight] = useState(100);
    const shouldScrollToEndRef = useRef(false);

    const isEditing = route.params?.action === 'edit';

    const services = watch('services');

    const scrollRef = useRef<ScrollView>(null);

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
        setShowModal(false)
    }

    async function onSubmit(data: ServiceProps) {
        try {
            if (isEditing) {
                await ServiceStorage.updateService(data);
                Alert.alert(t("alert.success.title"), t("alert.success.updated"));
            } else {
                await ServiceStorage.addService(data);
                Alert.alert(t("alert.success.title"), t("alert.success.created"));
            }
            navigation.navigate('home', { refresh: true });
        } catch (error) {
            console.error(error);
            Alert.alert(t("alert.error"), t("alert.duplicate.error"));
        }
    }

    useEffect(() => {
        const showSub = Keyboard.addListener('keyboardDidShow', e => {
            setKeyboardHeight(e.endCoordinates.height);
            if (shouldScrollToEndRef.current) {
                requestAnimationFrame(() => {
                    scrollRef.current?.scrollToEnd({ animated: true });
                    shouldScrollToEndRef.current = false;
                });
            }
        });
        const hideSub = Keyboard.addListener('keyboardDidHide', () => {
            setKeyboardHeight(100);
        });
        return () => {
            showSub.remove();
            hideSub.remove();
        };
    }, []);


    useEffect(() => {
        if (route.params?.action === 'create') {
            setLoading(false);
            return;
        }
        async function loadService() {
            const data = await ServiceStorage.getService();
            const found = data.find(item => item.id === route.params!.id);
            if (found) {
                setValue('id', found.id);
                setValue('title', found.title);
                setValue('client', found.client);
                setValue('status', found.status);
                setValue('value', found.value);
                setValue('discount', found.discount);
                setValue('services', found.services);
                setValue('createdAt', found.createdAt);
            }
            setLoading(false);
        }
        loadService();
    }, [route.params?.id, route.params?.action]);


    if (loading) {
        return (
            <SafeAreaView style={styles.containerLoading}>
                <ActivityIndicator size={'small'} color={colors.gray[400]} />
            </SafeAreaView>
        )
    }

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView
                ref={scrollRef}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: keyboardHeight }}
            >
                <View style={styles.headerContainer}>
                    <View style={styles.goBack}>
                        <TouchableOpacity activeOpacity={0.6} onPress={() => navigation.goBack()}>
                            <ChevronLeft size={24} color={colors.gray[600]} />
                        </TouchableOpacity>
                        <Text theme='secondary'>
                            {t('newOrder.header')}
                        </Text>
                    </View>
                </View>

                <View style={styles.containerContent}>

                    <View style={styles.containerInfo}>
                        <View style={styles.infoHeader}>
                            <Store size={16} color={colors.purple.base} />
                            <Text size='xs' style={{ color: colors.gray[500], }}>
                                {t('newOrder.info')}
                            </Text>
                        </View>
                        <View style={styles.input}>

                            <View>
                                <Controller
                                    control={control}
                                    name="title"
                                    rules={{
                                        required: t("input.newOrder.newOrderTitle.error.required"),
                                        maxLength: { value: 49, message: t("input.newOrder.newOrderTitle.error.maxLength") }
                                    }}
                                    render={({ field: { onChange, onBlur, value } }) => (
                                        <Input
                                            value={value}
                                            onChangeText={onChange}
                                            onBlur={onBlur}
                                            autoCapitalize='words'
                                            maxLength={50}
                                            placeholder={t("input.newOrder.newOrderTitle.placeholder")}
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
                                        required: t("input.newOrder.newOrderClient.error.required"),
                                        maxLength: { value: 49, message: t("input.newOrder.newOrderClient.error.maxLength") }
                                    }}
                                    render={({ field: { onChange, onBlur, value } }) => (
                                        <Input
                                            value={value}
                                            onChangeText={onChange}
                                            maxLength={50}
                                            autoCapitalize='words'
                                            onBlur={onBlur}
                                            placeholder={t("input.newOrder.newOrderClient.placeholder")}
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
                        onFocusDiscount={() => {
                            shouldScrollToEndRef.current = true;
                        }}

                    />
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <Button
                    label={t("button.cancel")}
                    variant='secondary'
                    onPress={() => navigation.goBack()}
                />
                <Button
                    icon={Check}
                    label={t("button.save")}
                    onPress={handleSubmit(onSubmit)}
                />
            </View>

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
        </SafeAreaView >
    )
}