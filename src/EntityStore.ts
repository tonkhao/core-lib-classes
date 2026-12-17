import type { EntityApi } from './EntityApi'

export type EntityId = string | undefined
export type Entity = {
    id: EntityId,
    [key: string]: any
}

export abstract class EntityStore {
    /** Контракт доступа к бэкенду — приходит снаружи (DI). */
    protected readonly api: EntityApi

    /** Все сущности, пришедшие с бэкенда. */
    protected entities: Entity[] = []

    protected constructor(api: EntityApi) {
        this.api = api
    }

    /** Загрузить сущности с бэкенда в стор. */
    async load(): Promise<void> {
        const items = await this.api.fetchAll()
        this.setAll(items)
    }

    /** Заменить всё содержимое стора. */
    protected setAll(items: Entity[]): void {
        this.entities = items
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



