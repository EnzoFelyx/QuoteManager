export type RootStackParamList = {
    home: undefined | { refresh: boolean }
    details: undefined | { id: string }
    newOrder: undefined
}

declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList { }
    }
}