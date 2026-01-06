import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "@/app/Home";
import Details from "@/app/Details";

const Stack = createNativeStackNavigator()

export function StackRoutes() {
    return (
        <Stack.Navigator
            screenOptions={{ headerShown: false }}
            initialRouteName="home"
        >
            <Stack.Screen name="home" component={Home} />
            <Stack.Screen name="details" component={Details} />
        </Stack.Navigator>
    )
}