import {UserEntity, UserRole} from "../entities/user.entity.js";


export class PublicUser {
    id: string
    name: string|null
    surname: string|null
    email: string|null
    avatarUrl: string|null
    role: UserRole
    createdAt: Date

    constructor(user: UserEntity) {
        this.id = user.id
        this.name = user.name
        this.surname = user.surname
        this.email = user.email
        this.avatarUrl = user.avatarUrl
        this.role = user.role
        this.createdAt = user.createdAt
    }
}