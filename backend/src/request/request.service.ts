import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { RequestDto } from 'src/dto/request.dto';
import { Request } from 'src/schema/request.schema';

@Injectable()
export class RequestService {
    constructor(
    @InjectModel(Request.name) private readonly model: Model<Request>) {}
    
    create(data:RequestDto){
        return this.model.create(data)
    }

    // update(data:any,id:Types.ObjectId){
    //     return this.model.findByIdAndUpdate(id,data)
    // }

    get(userId:Types.ObjectId){
        return this.model.find({userId})
    }

    list(){
        return this.model.find({status:'requested'}).populate('userId')
    }

    reqAction(id:Types.ObjectId,data:any) {
        return this.model.findByIdAndUpdate(id,data,{new:true})
    }
}
