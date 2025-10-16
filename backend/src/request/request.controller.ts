import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { RequestService } from './request.service';
import { JwtAuthGuard } from 'src/user/jwt.auth-guard';
import { RequestDto } from 'src/dto/request.dto';
import { Types } from 'mongoose';
import { RoleGuard } from '../role/role.guard';
import { Roles } from 'src/role/role.decorator';
import { Role } from 'src/role/role.enum';

@Controller('request')
@UseGuards(JwtAuthGuard)
export class RequestController {
    constructor(private readonly service:RequestService){}
    @Get()
    getEvents(@Req() req){
        const userId = req.user.userId
        return this.service.get(userId)
    }

    @Post()
    create(@Body() data:RequestDto,@Req() req){
        const id = req.user.userId
        data.userId = id
        this.service.create(data)
    }

    @UseGuards(RoleGuard)
    @Roles(Role.Admin)
    @Get('/status')
    getAll(){
        return this.service.list()
    }

    @UseGuards(RoleGuard)
    @Roles(Role.Admin)
    @Post('/action/:id')
    requestAction(@Body() data:any ,@Param('id') id:Types.ObjectId,@Req() req){
        const userId=req.user.userId
        data.approvedBy = userId
        return this.service.reqAction(id,data)
    }
}
