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
    private _initialEntities: Entity[] = []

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
            this._initialEntities = await this.api.fetchAll()
            // Копируем снапшот, чтобы мутации текущего состояния не портили первоначальное.
            this._entities = [...this._initialEntities]
        } catch (e) {
            this.error = e instanceof Error ? e.message : String(e)
        } finally {
            this.isLoading = false
        }
        
    }

    async add(entity: Entity) {
        this.isLoading = true
        try {
            const res = await this.api.add(entity)
            // Перечитываем стор, чтобы получить актуальные данные сервера.
            await this.load()
            this.isLoading = false
            return Promise.resolve()
        } catch (error) {
            console.log(error)
        } finally {
            this.isLoading = false
        }
    }

    getById(id: EntityId) {
        return this.entities.find((entity) => entity.id === id)
    }

    deleteById(id: EntityId) {
        console.log(`remove ${id}`)
    }

    reset() {
        // Копируем снапшот, чтобы последующие мутации не затирали первоначальное состояние.
        this._entities = [...this._initialEntities]
    }
}



