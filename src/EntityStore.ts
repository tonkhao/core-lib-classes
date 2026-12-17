export type EntityId = string | undefined
export type Entity = {
    id: EntityId,
    [key: string]: any
}

export abstract class EntityStore {

    protected entities: Entity[] | undefined = [
        { id: '1', title: 'Тестовая сущность 1' },
        { id: '2', title: 'Тестовая сущность 2' },
        { id: '3', title: 'Тестовая сущность 3' },
    ]

    getAll() {
        return this.entities
    }

    getById(id: EntityId) {
        return this.entities?.find((entity) => entity.id === id)
    }

    deleteById(id: EntityId) {
        console.log(`remove ${id}`)
    }

    clear() {
        this.entities = undefined
    }
}


