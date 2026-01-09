import Welcome from '@/app/Welcome'
import { RootStackParamList } from '@/types/navigation'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { StackRoutes } from './StackRoutes'

const RootStack = createNativeStackNavigator<RootStackParamList>()

export function WelcomeRoute() {
    return (
        <RootStack.Navigator screenOptions={{ headerShown: false }}>
            <RootStack.Screen name="welcome" component={Welcome} />
            <RootStack.Screen name="app" component={StackRoutes} />
        </RootStack.Navigator>
    )
}
