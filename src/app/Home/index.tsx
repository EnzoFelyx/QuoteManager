import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Status, StatusVariant } from '@/components/Status';
import { ServiceProps } from '@/mock/services';
import { STORAGE_KEYS } from '@/storage/serviceStorage';
import { colors } from '@/styles/theme';
import { calcDiscount, formatCurrency } from '@/utils/MaskMoney';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { Plus, Search, SlidersHorizontal } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, FlatList, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Filter from './Filter';
import { styles } from './styles';
import { Text } from '@/components/Text';
import { bootstrapStorage } from '@/storage/storageBootstrap';

type ServiceItemProps = {
    item: ServiceProps
}

type ProductRouteParams = {
    refresh: boolean;
};

type RouteProps = RouteProp<{ Home: ProductRouteParams }, "Home">;

type OrderBy = | 'recent' | 'old' | 'highest' | 'lowest' | null

export default function Home() {

    const navigation = useNavigation()
    const route = useRoute<RouteProps>()

    const { t } = useTranslation()

    const [services, setServices] = useState<ServiceProps[]>([])
    const [loading, setLoading] = useState(true)

    const [appliedOrderBy, setAppliedOrderBy] = useState<OrderBy>('recent')
    const [appliedStatus, setAppliedStatus] = useState<StatusVariant[]>([])

    const [search, setSearch] = useState('');
    const [showModal, setShowModal] = useState<boolean>(false);

    const [hasActiveFilter, setHasActiveFilter] = useState(false)

    const isFilterActive = search.length > 0 || hasActiveFilter

    const draftCount = services.filter(service => service.status === 'draft').length;

    async function loadServices() {
        try {
            setLoading(true)
            const data = await AsyncStorage.getItem(STORAGE_KEYS.SERVICES)
            if (data) {
                const parsed: ServiceProps[] = JSON.parse(data)
                const formatted = parsed.map(service => ({
                    ...service,
                    updatedAt: new Date(service.updatedAt),
                }))

                setServices(formatted)
                setLoading(false)
            }
        } catch (error) {
            console.error('Erro ao carregar serviços:', error)
        }
    }

    const filteredServices = services
        .filter(service => {
            if (search.trim()) {
                const searchText = search.toLowerCase()
                const matchesSearch =
                    service.title.toLowerCase().includes(searchText) ||
                    service.client.toLowerCase().includes(searchText)

                if (!matchesSearch) return false
            }

            if (appliedStatus.length > 0 && !appliedStatus.includes(service.status)) {
                return false
            }

            return true
        })
        .sort((a, b) => {
            if (!appliedOrderBy) return 0

            switch (appliedOrderBy) {
                case 'recent':
                    return b.updatedAt.getTime() - a.updatedAt.getTime()

                case 'old':
                    return a.updatedAt.getTime() - b.updatedAt.getTime()

                case 'highest':
                    return b.value - a.value

                case 'lowest':
                    return a.value - b.value

                default:
                    return 0
            }
        })

    function ServiceItem({ item }: ServiceItemProps) {
        return (
            <TouchableOpacity
                onPress={() => navigation.navigate("details", { id: item.id })}
                style={styles.containerItem}
                activeOpacity={0.6}
            >
                <View style={{ gap: 4, flex: 1 }}>
                    <Text theme='secondary' size='md'>{item.title}</Text>
                    <Text>{item.client}</Text>
                </View>

                <View style={styles.valueContainer}>
                    <Text size='xs'>{t("coin")}</Text>
                    <Text theme='secondary' size='md'>
                        {item.discount && item.discount > 0
                            ? formatCurrency(item.value - calcDiscount(item.value, item.discount ?? 0))
                            : formatCurrency(item.value)
                        }
                    </Text>
                </View>

                <View style={styles.status}>
                    <Status variant={item.status} />
                </View>
            </TouchableOpacity>
        )
    }

    useEffect(() => {
        if (route.params?.refresh) {
            loadServices()
        }
    }, [route.params])

    useEffect(() => {
        async function init() {
            await bootstrapStorage()
            await loadServices()
        }
        init()
    }, [])

    if (loading) {
        return (
            <SafeAreaView style={styles.containerLoading}>
                <ActivityIndicator size={'small'} color={colors.gray[400]} />
            </SafeAreaView>
        )
    }

    return (
        <SafeAreaView style={styles.container}>

            <View style={{ padding: 20, gap: 16, justifyContent: 'space-between', flexDirection: 'row' }}>
                <View>
                    <Text theme='secondary' size='lg' purple>
                        {t('home.header')}
                    </Text>

                    <Text style={{ color: colors.gray[500] }}>
                        {t('home.subtitle', { count: draftCount })}
                    </Text>
                </View>

                <Button
                    onPress={() => navigation.navigate("newOrder", { action: 'create' })}
                    icon={Plus}
                    label={t("button.new")}
                />
            </View>

            <View style={{ paddingHorizontal: 20, gap: 24 }}>

                <View style={{ flexDirection: 'row', gap: 8 }}>
                    <Input
                        value={search}
                        onChangeText={setSearch}
                        icon={Search}
                        placeholder={t("input.home.placeholder")}
                    />

                    <TouchableOpacity
                        activeOpacity={0.6}
                        style={[
                            styles.filter,
                            { backgroundColor: isFilterActive ? colors.purple.base : colors.gray[100] }
                        ]}
                        onPress={() => setShowModal(true)}
                    >
                        <SlidersHorizontal
                            size={20}
                            color={isFilterActive ? colors.gray[100] : colors.purple.base}
                        />
                    </TouchableOpacity>
                </View>

                <FlatList
                    data={filteredServices}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ gap: 8 }}
                    showsVerticalScrollIndicator={false}
                    ListFooterComponent={<View style={{ height: 200 }} />}
                    renderItem={({ item }) => (
                        <ServiceItem item={item} />
                    )}
                />
            </View>

            <Filter
                visible={showModal}
                onClose={() => setShowModal(false)}
                appliedOrderBy={appliedOrderBy}
                appliedStatus={appliedStatus}
                onApply={({ orderBy, status }) => {
                    setAppliedOrderBy(orderBy)
                    setAppliedStatus(status)
                    setHasActiveFilter(status.length > 0 || orderBy !== 'recent')
                    setShowModal(false)
                }}
            />

        </SafeAreaView >
    )
}