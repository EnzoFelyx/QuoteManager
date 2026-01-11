import { ServiceStorage } from "./serviceStorage";
import i18n from '../../i18n'

export async function bootstrapStorage() {
    await ServiceStorage.seedService(i18n.language === 'pt-BR' ? 'ptbr' : 'enus')
}
