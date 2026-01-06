export type RootStackParamList = {
    home: undefined
    details: undefined | { id: string }
    newOrder: undefined
}

declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList { }
    }
}