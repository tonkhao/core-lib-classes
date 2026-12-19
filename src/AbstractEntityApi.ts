import axios, { type AxiosInstance } from 'axios'
import type { Entity } from './AbstractEntityStore'

export abstract class AbstractEntityApi {
    // Общий HTTP-клиент (AxiosInstance), через который идут все запросы этого API.
    protected readonly apiConnector: AxiosInstance

    // Путь к коллекции ресурса на сервере задаёт конкретная реализация API.
    protected abstract readonly endpoint: string

    protected constructor(baseURL: string) {
        this.apiConnector = axios.create({baseURL})
    }

    public async fetchAll(): Promise<Entity[]> {
        const response = await this.apiConnector.get<Entity[]>(this.endpoint)
        return response.data
    }

    public async add(entity: Entity): Promise<Entity> {
        const response = await this.apiConnector.post<Entity>(this.endpoint, entity)
        return response.data
    }
}
