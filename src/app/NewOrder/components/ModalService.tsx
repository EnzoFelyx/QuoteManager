import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Text } from '@/components/Text';
import { ServiceOrderProps } from '@/mock/services';
import { colors, fontFamily } from '@/styles/theme';
import { formatCurrency } from '@/utils/MaskMoney';
import { Check, Minus, Plus, Trash, X } from 'lucide-react-native';
import React, { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Keyboard, Modal, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
    visible: boolean
    onClose: () => void
    onSubmitService: (data: ServiceOrderProps) => void
    editingService?: ServiceOrderProps | null
    onDeleteService?: (id: string) => void
}

const MIN_QUANTITY = 1
const MAX_QUANTITY = 9

export default function ModalService({ visible, onClose, onSubmitService, editingService, onDeleteService }: Props) {

    const { t } = useTranslation()

    const { control, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<ServiceOrderProps>({
        mode: 'onChange',
        defaultValues: {
            serviceName: '',
            serviceDescription: '',
            priceInCents: 0,
            quantity: 1,
        }
    })

    const priceInCents = watch('priceInCents')
    const quantity = watch('quantity')

    const [keyboardHeight, setKeyboardHeight] = React.useState(0);

    function handleDecrease() {
        setValue(
            'quantity',
            Math.max(MIN_QUANTITY, quantity - 1),
            { shouldValidate: true }
        )
    }

    function handleIncrease() {
        setValue(
            'quantity',
            Math.min(MAX_QUANTITY, quantity + 1),
            { shouldValidate: true }
        )
    }

    function handleChangeMoney(text: string) {
        const onlyNumbers = text.replace(/\D/g, '')
        const value = Number(onlyNumbers)

        setValue('priceInCents', value, { shouldValidate: true })
    }

    function handleDeleteService() {
        if (!editingService) return;
        onDeleteService?.(editingService.id);
        reset({
            serviceName: '',
            serviceDescription: '',
            priceInCents: 0,
            quantity: 1,
        });
        onClose();
    }

    function onSubmit(data: ServiceOrderProps) {
        const serviceData: ServiceOrderProps = {
            ...data,
            id: editingService?.id ?? Date.now().toString(),
        }
        onSubmitService(serviceData)
        reset({
            serviceName: '',
            serviceDescription: '',
            priceInCents: 0,
            quantity: 1,
        })
        onClose()
    }

    useEffect(() => {
        const showSub = Keyboard.addListener('keyboardDidShow', e => {
            setKeyboardHeight(e.endCoordinates.height);
        })
        const hideSub = Keyboard.addListener('keyboardDidHide', () => {
            setKeyboardHeight(0);
        })
        return () => {
            showSub.remove();
            hideSub.remove();
        };
    }, []);

    useEffect(() => {
        if (editingService) {
            reset(editingService)
        } else {
            reset({
                serviceName: '',
                serviceDescription: '',
                priceInCents: 0,
                quantity: 1,
            })
        }
    }, [editingService, reset])

    return (
        <Modal
            visible={visible}
            animationType='fade'
            transparent
        >
            <View style={styles.container}>
                <View
                    style={[
                        styles.containerContent,
                        { paddingBottom: keyboardHeight },
                    ]}
                >
                    <SafeAreaView>
                        <View style={styles.header}>
                            <Text theme='secondary'>
                                {editingService ?
                                    t('newOrder.modalService.editHeader') : t('newOrder.modalService.createHeader')}
                            </Text>
                            <TouchableOpacity
                                style={{ padding: 4 }}
                                onPress={() => onClose()}
                            >
                                <X size={24} color={colors.gray[600]} />
                            </TouchableOpacity>
                        </View>


                        <View style={styles.inputContainer}>

                            <View>
                                <Controller
                                    control={control}
                                    name="serviceName"
                                    rules={{
                                        required: t("input.newOrder.modal.name.error.required"),
                                        maxLength: { value: 49, message: t("input.newOrder.modal.name.error.maxLength") },
                                    }}
                                    render={({ field: { value, onChange } }) => (
                                        <Input
                                            autoCapitalize='sentences'
                                            placeholder={t("input.newOrder.modal.name.placeholder")}
                                            maxLength={50}
                                            value={value}
                                            onChangeText={onChange}
                                        />
                                    )}
                                />

                                {errors.serviceName && (
                                    <View style={{ paddingLeft: 16, }}>
                                        <Text style={{ color: colors.danger.base }}>
                                            {errors.serviceName.message}
                                        </Text>
                                    </View>
                                )}
                            </View>

                            <View>
                                <Controller
                                    control={control}
                                    name="serviceDescription"
                                    rules={{
                                        required: t("input.newOrder.modal.description.error.required"),
                                        maxLength: { value: 119, message: t("input.newOrder.modal.description.error.maxLength") },
                                    }}
                                    render={({ field: { value, onChange } }) => (
                                        <Input
                                            placeholder={t("input.newOrder.modal.description.placeholder")}
                                            autoCapitalize='sentences'
                                            multiline
                                            submitBehavior='blurAndSubmit'
                                            numberOfLines={4}
                                            maxLength={120}
                                            value={value}
                                            onChangeText={onChange}
                                            styleContainer={{
                                                height: 120,
                                                alignItems: 'flex-start',
                                            }}
                                            style={styles.input}
                                        />
                                    )}
                                />

                                {errors.serviceDescription && (
                                    <View style={{ paddingLeft: 16, }}>
                                        <Text style={{ color: colors.danger.base }}>
                                            {errors.serviceDescription.message}
                                        </Text>
                                    </View>
                                )}
                            </View>

                            <View style={{ flexDirection: 'row', gap: 8 }}>

                                <Controller
                                    control={control}
                                    name="priceInCents"
                                    render={() => (
                                        <Input
                                            money
                                            keyboardType="numeric"
                                            value={formatCurrency(priceInCents)}
                                            onChangeText={handleChangeMoney}
                                            placeholder={t("moneySet")}
                                        />
                                    )}
                                />

                                <Controller
                                    control={control}
                                    name="quantity"
                                    rules={{
                                        min: { value: 1, message: 'Quantidade mínima é 1' },
                                        max: { value: 9, message: 'Quantidade máxima é 9' },
                                    }}
                                    render={() => (

                                        <View style={styles.quantity}>
                                            <TouchableOpacity
                                                style={{ padding: 2 }}
                                                onPress={handleDecrease}
                                                disabled={quantity === MIN_QUANTITY}
                                            >
                                                <Minus
                                                    color={
                                                        quantity === MIN_QUANTITY
                                                            ? colors.gray[400]
                                                            : colors.purple.base
                                                    }
                                                    size={18}
                                                />
                                            </TouchableOpacity>
                                            <Text>{quantity}</Text>
                                            <TouchableOpacity
                                                style={{ padding: 2 }}
                                                onPress={handleIncrease}
                                                disabled={quantity === MAX_QUANTITY}
                                            >
                                                <Plus
                                                    color={
                                                        quantity === MAX_QUANTITY
                                                            ? colors.gray[400]
                                                            : colors.purple.base
                                                    }
                                                    size={18}
                                                />
                                            </TouchableOpacity>
                                        </View>
                                    )}
                                />
                            </View>
                        </View>

                        <View style={styles.footer}>
                            {editingService &&
                                <TouchableOpacity
                                    activeOpacity={0.5}
                                    style={styles.icons}
                                    onPress={handleDeleteService}
                                >
                                    <Trash color={colors.danger.base} size={24} />
                                </TouchableOpacity>
                            }
                            <Button
                                icon={Check}
                                label={t("button.save")}
                                onPress={handleSubmit(onSubmit)}
                            />
                        </View>
                    </SafeAreaView>
                </View>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: "rgba(0,0,0,0.3)"
    },
    containerContent: {
        backgroundColor: colors.gray.white,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16
    },
    header: {
        padding: 20,
        flexDirection: 'row',
        gap: 16,
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderColor: colors.gray[200]
    },
    title: {
        fontSize: 14,
        lineHeight: 20,
        fontFamily: fontFamily.bold,
        color: colors.gray[700]
    },
    footer: {
        padding: 20,
        gap: 12,
        justifyContent: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        borderTopWidth: 1,
        borderColor: colors.gray[200]
    },
    icons: {
        backgroundColor: colors.gray[100],
        borderWidth: 1,
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 30,
        borderColor: colors.gray[300]
    },
    inputContainer: {
        padding: 20,
        paddingBottom: 32,
        gap: 12
    },
    input: {
        flex: 1,
        fontSize: 16,
        fontFamily: fontFamily.regular,
        lineHeight: 24,
        color: colors.gray[700],
        height: '100%',
        textAlignVertical: 'top',
    },
    quantity: {
        height: 48,
        borderWidth: 1,
        borderRadius: 30,
        paddingHorizontal: 16,
        backgroundColor: colors.gray[100],
        borderColor: colors.gray[300],
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    }
})