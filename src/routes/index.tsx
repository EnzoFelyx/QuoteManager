import { NavigationContainer } from "@react-navigation/native";
import { WelcomeRoute } from "./WelcomeRoute";

export function Routes() {
    return (
        <NavigationContainer>
            <WelcomeRoute />
        </NavigationContainer>
    )
}