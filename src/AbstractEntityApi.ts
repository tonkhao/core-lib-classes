import type { Entity } from './AbstractEntityStore'

export abstract class AbstractEntityApi {
    abstract fetchAll(): Promise<Entity[]>
}
