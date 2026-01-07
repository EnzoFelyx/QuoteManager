import { ServiceStorage } from "./serviceStorage";

export async function bootstrapStorage() {
    await ServiceStorage.seedService()
}
