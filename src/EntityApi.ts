import type { Entity } from './EntityStore'

export abstract class EntityApi {
    abstract fetchAll(): Promise<Entity[]>
}
