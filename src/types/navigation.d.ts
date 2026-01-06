export type RootStackParamList = {
    home: undefined
    details: undefined | { id: string }
}

declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList { }
    }
}