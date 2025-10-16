import { Body, Controller, Post } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
    constructor(private readonly userService : UserService){}

    @Post('register')
    register(@Body() data:any){
        return this.userService.create(data)
    }

    @Post('login')
    signin(@Body() data:any){
        return this.userService.login(data)
    }
}
