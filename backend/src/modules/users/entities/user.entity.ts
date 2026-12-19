import {Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn} from "typeorm";

export enum UserRole {
    USER = "user",
    MODERATOR = "moderator",
    ADMIN = "admin",
}


@Entity({ name: 'users'})
@Index('uq_users_login', ['email'], { unique: true })
@Index('uq_users_refresh_token_hash', ['refreshTokenHash'], {
    unique: true,
    where: '"refreshTokenHash" IS NOT NULL',
})
export class UserEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string

    @Column({type: "varchar", length: 320, nullable: true})
    email: string

    @Column({type: 'varchar', length: 255, select: false})
    passwordHash: string

    @Column({type: "varchar", length: 64, nullable: true, select: false})
    refreshTokenHash: string|null

    @Column({type: 'timestamptz', nullable: true, select: false})   
    refreshTokenExpiresAt: Date|null

    @Column({type: "varchar", length: 320, nullable: true})
    name: string|null

    @Column({type: "varchar", length: 320, nullable: true})
    surname: string|null

    @Column({ type: 'varchar', length: 500, nullable: true })
    avatarUrl: string|null

    @Column({type: "enum", enum: UserRole, default: UserRole.USER})
    role: UserRole

    @CreateDateColumn({type: "timestamptz"})
    createdAt: Date
}

