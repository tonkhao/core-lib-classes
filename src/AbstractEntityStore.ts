import type { AbstractEntityApi } from './AbstractEntityApi'

export type EntityId = string | undefined
export type Entity = {
    id: EntityId,
    [key: string]: any
}

export abstract class AbstractEntityStore {
    protected readonly api: AbstractEntityApi
    // Внутреннее хранилище сущностей; наружу — только через аксессоры ниже.
    private _entities: Entity[] = []

    isLoading: boolean = false
    error: string | null = null

    protected constructor(api: AbstractEntityApi) {
        this.api = api
    }

    // Публичное чтение списка (только на чтение).
    get entities(): readonly Entity[] {
        return this._entities
    }

    // Запись списка — доступна внутри класса и наследникам.
    protected set entities(value: Entity[]) {
        this._entities = value
    }

    async load() {
        this.isLoading = true
        this.error = null
        try {
            this.entities = await this.api.fetchAll()
            this.isLoading = false
        } catch (e) {
            this.error = e instanceof Error ? e.message : String(e)
        } finally {
            this.isLoading = false
        }
        
    }

    getAll() {
        return this.entities
    }

    getById(id: EntityId) {
        return this.entities.find((entity) => entity.id === id)
    }

    deleteById(id: EntityId) {
        console.log(`remove ${id}`)
    }

    clear() {
        this.entities = []
    }
}



