import {BadRequestException, Body, Controller, Post} from '@nestjs/common';
import {AuthService, type LoginInput, type RegisterInput} from "./auth.service.js";

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService ) {

    }
    @Post('register')
    register(@Body() input: RegisterInput ) {
        if (!input || !input.email || !input.password || !input.name || !input.surname) throw new BadRequestException({code: "CODE_HUETA"})
        return this.authService.register(input)
    }
    @Post('login')
    login(@Body() input: LoginInput) {
        if (!input || !input.email || !input.password) throw new BadRequestException({code: "CODE_HUETA"})
        return this.authService.login(input)
    }
    @Post('logout')
    logout() {
        return this.authService.logout()
    }
}
//to public user t.e dto
//расширить тайпорм юзера