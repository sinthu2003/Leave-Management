import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { UserModule } from './user/user.module';
import { RequestModule } from './request/request.module';
import { JwtStrategy } from './user/jwt.strategy';
import { PassportModule } from '@nestjs/passport';

@Module({
  imports: [MongooseModule.forRoot('mongodb://localhost:27017/leave'),
    UserModule,
    RequestModule,PassportModule
  ],
  controllers: [AppController],
  providers: [AppService,JwtStrategy],
})
export class AppModule {}
