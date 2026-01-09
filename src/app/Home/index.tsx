import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Status, StatusVariant } from '@/components/Status';
import { ServiceProps } from '@/mock/services';
import { STORAGE_KEYS } from '@/storage/serviceStorage';
import { colors, fontFamily } from '@/styles/theme';
import { calcDiscount, formatCurrency } from '@/utils/MaskMoney';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { Plus, Search, SlidersHorizontal } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, FlatList, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { changeLanguage } from '../../../i18n/changeLanguage';
import Filter from './Filter';
import { styles } from './styles';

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

    const [appliedOrderBy, setAppliedOrderBy] = useState<OrderBy>('highest')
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
                    <Text style={styles.titleItem}>{item.title}</Text>
                    <Text style={styles.clientItem}>{item.client}</Text>
                </View>

                <View style={styles.valueContainer}>
                    <Text style={styles.coinSimbol}>{t("coin")}</Text>
                    <Text style={styles.value}>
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
        loadServices()
    }, [])

    useEffect(() => {
        if (route.params?.refresh) {
            loadServices()
        }
    }, [route.params])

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
                    <Text style={styles.header}>
                        {t('home.header')}
                    </Text>

                    <Text style={styles.subtitle}>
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

                <View style={{ flexDirection: 'row', gap: 8 }}>
                    <Button label="Português" onPress={() => changeLanguage('pt_br')} />
                    <Button label="English" onPress={() => changeLanguage('en_us')} />
                </View>

                <FlatList
                    data={filteredServices}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ gap: 8 }}
                    showsVerticalScrollIndicator={false}
                    ListFooterComponent={<View style={{ height: 300 }} />}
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
                    setHasActiveFilter(status.length > 0 || orderBy !== 'highest')
                    setShowModal(false)
                }}
            />

        </SafeAreaView >
    )
}