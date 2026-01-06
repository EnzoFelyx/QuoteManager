import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Status } from '@/components/Status';
import { ServiceProps, servicesMock } from '@/mock/services';
import { colors, fontFamily } from '@/styles/theme';
import { formatToBRL, maskMoney } from '@/utils/MaskMoney';
import { useNavigation } from '@react-navigation/native';
import { Plus, Search, SlidersHorizontal } from 'lucide-react-native';
import React, { useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Filter from './Filter';
import { styles } from './styles';

type ServiceItemProps = {
    item: ServiceProps
}

export default function Home() {

    const [price, setPrice] = useState('');
    const [search, setSearch] = useState('');

    const [showModal, setShowModal] = useState<boolean>(false);

    function handleChangePrice(text: string) {
        const masked = maskMoney(text);
        setPrice(masked);
    }

    const navigation = useNavigation()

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
                    <Text style={styles.brl}>R$</Text>
                    <Text style={styles.value}>{formatToBRL(item.value)}</Text>
                </View>

                <View style={styles.status}>
                    <Status variant={item.status} />
                </View>
            </TouchableOpacity>
        )
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={{ padding: 20, gap: 16, justifyContent: 'space-between', flexDirection: 'row' }}>
                <View>
                    <Text style={{
                        fontFamily: fontFamily.bold,
                        fontSize: 18,
                        lineHeight: 24,
                        color: colors.purple.base
                    }}>
                        Orçamentos
                    </Text>

                    <Text style={{
                        fontFamily: fontFamily.regular,
                        fontSize: 14,
                        lineHeight: 20,
                        color: colors.gray[500]
                    }}>
                        Você tem 1 item em rascunho
                    </Text>
                </View>

                <Button
                    onPress={() => navigation.navigate("newOrder")}
                    icon={Plus}
                    label='Novo'
                />
            </View>

            <View style={{ paddingHorizontal: 20, gap: 24 }}>

                <View style={{ flexDirection: 'row', gap: 8 }}>
                    <Input
                        value={search}
                        onChangeText={setSearch}
                        icon={Search}
                        placeholder='Título ou cliente'
                    />

                    <TouchableOpacity
                        activeOpacity={0.6}
                        style={styles.filter}
                        onPress={() => setShowModal(true)}
                    >
                        <SlidersHorizontal size={20} color={colors.purple.base} />
                    </TouchableOpacity>
                </View>

                <FlatList
                    data={servicesMock}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ gap: 8 }}
                    ListFooterComponent={<View style={{ height: 300 }} />}
                    renderItem={({ item }) => (
                        <ServiceItem item={item} />
                    )}
                />
            </View>

            <Filter
                visible={showModal}
                onClose={() => setShowModal(false)}
            />
        </SafeAreaView >
    )
}