import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { User, UserSchema } from 'src/schema/user.schema';

@Module({
  imports:[
    MongooseModule.forFeature([
      {
        name:User.name,
        schema:UserSchema
      }
    ]),
    JwtModule.register({
      signOptions:{expiresIn:'1d'},
      secret:"leave"
    }),PassportModule
  ],
  controllers: [UserController],
  providers: [UserService]
})
export class UserModule {}
