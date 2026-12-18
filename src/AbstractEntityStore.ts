import type { AbstractEntityApi } from './AbstractEntityApi'

export type EntityId = string | undefined
export type Entity = {
    id: EntityId,
    [key: string]: any
}

export abstract class AbstractEntityStore {
    protected readonly api: AbstractEntityApi
    protected entities: Entity[] = []

    protected constructor(api: AbstractEntityApi) {
        this.api = api
    }

    async load() {
        this.entities = await this.api.fetchAll()
    }

    getAll() {
        return this.api.fetchAll()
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



