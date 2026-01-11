import AsyncStorage from "@react-native-async-storage/async-storage"
import { ServiceProps, servicesMockPTBR, servicesMockENUS } from "@/mock/services"

export const STORAGE_KEYS = {
    SERVICES: '@app:services',
    SERVICES_BOOTSTRAPPED: '@services_bootstrapped',
}

type Language = 'ptbr' | 'enus'

export function generateId(): string {
    return Math.random().toString(16).slice(2, 8)
}


async function seedService(language: Language) {
    const stored = await AsyncStorage.getItem(STORAGE_KEYS.SERVICES)
    if (stored) {
        return false
    }
    const data = language === 'ptbr' ? servicesMockPTBR : servicesMockENUS
    await AsyncStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(data))
    return true
}

async function getService(): Promise<ServiceProps[]> {
    try {
        const storage = await AsyncStorage.getItem(STORAGE_KEYS.SERVICES)
        return storage ? JSON.parse(storage) : []
    } catch (error) {
        throw new Error("SERVICES_GET: " + error)
    }
}

async function saveService(services: ServiceProps[]): Promise<void> {
    try {
        await AsyncStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(services))
    } catch (error) {
        throw new Error("SERVICES_SAVE" + error)
    }
}

async function addService(newService: ServiceProps): Promise<ServiceProps[]> {
    const services = await getService()
    const updatedServices = [...services, newService]

    await saveService(updatedServices)

    return updatedServices
}

async function updateService(updated: ServiceProps): Promise<void> {
    const data = await getService();

    const newData = data.map(item =>
        item.id === updated.id
            ? { ...updated, updatedAt: new Date() }
            : item
    );
    await AsyncStorage.setItem(
        STORAGE_KEYS.SERVICES,
        JSON.stringify(newData)
    );
}


async function deleteService(id: string): Promise<void> {
    const services = await getService()
    const updatedServices = services.filter((service) => service.id !== id)

    await saveService(updatedServices)
}

async function duplicateService(id: string): Promise<ServiceProps> {

    const services = await getService()
    const targetService = services.find(service => service.id === id)

    if (!targetService) {
        throw new Error('Erro ao achar o serviço')
    }

    const now = new Date()

    const duplicatedService: ServiceProps = {
        ...targetService,
        id: generateId(),
        createdAt: now,
        updatedAt: now,
    }

    const updatedServices = [...services, duplicatedService]

    await saveService(updatedServices)

    return duplicatedService
}

export const ServiceStorage = {
    seedService,
    getService,
    saveService,
    addService,
    updateService,
    duplicateService,
    deleteService
}