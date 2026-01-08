export type RootStackParamList = {
    home: undefined | { refresh: boolean }
    details: undefined | { id: string }
    newOrder: undefined | { id?: string, action?: 'create' | 'edit'}
}

declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList { }
    }
}