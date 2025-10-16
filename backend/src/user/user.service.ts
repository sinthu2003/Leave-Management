import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import * as bcrypt from 'bcrypt'
import { JwtService } from '@nestjs/jwt';
import { User } from 'src/schema/user.schema';

@Injectable()
export class UserService {

    constructor(
      @InjectModel(User.name) private readonly userModel: Model<User>,
      private jwt: JwtService
    ) {}

    // create User
    async create(user : any){
        const {name,email,password,mobile} = user
        // check existing email
        const existingUser = await this.userModel.findOne({email});
        if(existingUser){
            throw new BadRequestException('Email already in use')
        }
        // hash
        const hash = await bcrypt.hash(password,10)
        return this.userModel.create({
            name,email,password:hash,mobile
        })
    }

    // login
    async login(data : any){
        const {email,password} = data
        const checkUser = await this.userModel.findOne({email})
        if(checkUser){
            const checkPass = await bcrypt.compare(password,checkUser.password)
            if(!checkPass){
                throw new UnauthorizedException('Wrong Email or Password')
            }
            return this.generateToken(checkUser)
        }
        throw new UnauthorizedException('Wrong Email or Password')
    }

    // create token
    async generateToken(checkUser : any){
        const id=checkUser._id.toString()
        return this.jwt.sign({id:id,role:checkUser.role})
    }
}
