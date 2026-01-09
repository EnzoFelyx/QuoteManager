import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "@/app/Home";
import Details from "@/app/Details";
import NewOrder from "@/app/NewOrder";
import { AppStackParamList } from "@/types/navigation";

const Stack = createNativeStackNavigator<AppStackParamList>()

export function StackRoutes() {
    return (
        <Stack.Navigator
            screenOptions={{ headerShown: false }}
            initialRouteName="home"
        >
            <Stack.Screen name="home" component={Home} />
            <Stack.Screen name="details" component={Details} />
            <Stack.Screen name="newOrder" component={NewOrder} />
        </Stack.Navigator>
    )
}