import AsyncStorage from '@react-native-async-storage/async-storage'
import { ServiceStorage } from './serviceStorage'
import { STORAGE_KEYS } from './serviceStorage'
import i18n from '../../i18n'

export async function bootstrapStorage() {

    const alreadyBootstrapped = await AsyncStorage.getItem(
        STORAGE_KEYS.SERVICES_BOOTSTRAPPED
    )
    if (alreadyBootstrapped) return

    const language = i18n.language === 'pt_br' ? 'ptbr' : 'enus'
    await ServiceStorage.seedService(language)
    await AsyncStorage.setItem(STORAGE_KEYS.SERVICES_BOOTSTRAPPED, 'true')
}
