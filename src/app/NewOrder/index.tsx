import { colors } from '@/styles/theme';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/* type NewOrderRouteParams = {
    id: string;
};

type RouteProps = RouteProp<{ Product: NewOrderRouteParams }, "NewOrder">;
 */

export default function NewOrder() {

    const navigation = useNavigation()

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.gray.white, justifyContent: 'center', alignItems: 'center' }}>
            <Text>Bem vindo ao new order</Text>
        </SafeAreaView >
    )
}

const styles = StyleSheet.create({

})