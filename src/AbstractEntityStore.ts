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

    async load(): Promise<void> {
        this.entities = await this.api.fetchAll()
    }

    getAll(): Entity[] {
        return this.entities
    }

    getById(id: EntityId): Entity | undefined {
        return this.entities.find((entity) => entity.id === id)
    }

    deleteById(id: EntityId) {
        console.log(`remove ${id}`)
    }

    clear() {
        this.entities = []
    }
}



