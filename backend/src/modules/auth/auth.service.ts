import {ConflictException, Injectable, UnauthorizedException} from '@nestjs/common';
import {UsersService} from "../users/users.service.js";
import {JwtService} from "@nestjs/jwt";
import {ConfigService} from "@nestjs/config";
import * as argon2 from 'argon2'
import {UserEntity} from "../users/entities/user.entity.js";
import {createHash, randomBytes} from "node:crypto";
import {PublicUser} from "../users/dto/user.dto.js";

export interface RegisterInput {
    email: string
    password: string
    name: string
    surname: string
}

export interface LoginInput {
    email: string
    password: string
}


@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UsersService,
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService
    ) {
    }

    async register(input: RegisterInput) {
        const email = input.email.trim().toLowerCase()
        const name = input.name
        const surname = input.surname
        const  user = await this.userService.findForAuth(email)
        if (user) throw new ConflictException({code: 'LOGIN_ALREADY_USED'})
        const passwordHash = await argon2.hash(input.password, {type: argon2.argon2id})
        try {
            const user = await this.userService.create(email, passwordHash, name, surname)
            return new PublicUser(user)

        } catch (error) {
             throw error
        }
    }

    async login(input: LoginInput) {
        const email = input.email.trim().toLowerCase()
        const user = await this.userService.findForAuth(email)
        const valid = user ? await argon2.verify(user.passwordHash, input.password) : false
        if (!user || !valid) throw new UnauthorizedException({code: "INVALID_CREDENTIALS"})
        return this.createToken(user)
    }

    async logout() {

    }


    private async createToken(user: UserEntity) {
        const refreshToken = randomBytes(32).toString("base64url")
        const refreshTtlSeconds = Number(this.configService.getOrThrow<string | number>('JWT_REFRESH_TTL_SECONDS'))
        await this.userService.setRefreshToken(user.id, this.hashToken(refreshToken), new Date(Date.now() + refreshTtlSeconds * 1000))
        return {
            user: new PublicUser(user),
            accessToken: await this.jwtService.signAsync({sub: user.id}),
            refreshToken
        }
    }

    private  hashToken(refreshToken: string) {
        return createHash('sha256').update(refreshToken).digest('hex')
    }
}
