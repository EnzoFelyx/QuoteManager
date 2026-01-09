export type RootStackParamList = {
  welcome: undefined
  app: undefined
}

export type AppStackParamList = {
  home: undefined | { refresh: boolean }
  details: undefined | { id: string }
  newOrder: { id?: string; action?: 'create' | 'edit' } | undefined
}

declare global {
  namespace ReactNavigation {
    interface RootParamList
      extends RootStackParamList,
      AppStackParamList { }
  }
}