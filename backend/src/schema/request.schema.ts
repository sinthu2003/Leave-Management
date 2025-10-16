import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { User } from "./user.schema";
import { Types } from "mongoose";

@Schema({timestamps:true})
export class Request{
    @Prop({required:true})
    from_date:Date

    @Prop({required:true})
    to_date:Date

    @Prop({required:true})
    reason:string

    @Prop({required:true})
    type:string

    @Prop({required:true,default:'requested'})
    status:string

    @Prop({type:Types.ObjectId,ref:'User'})
    userId:User

    @Prop({type:Types.ObjectId,ref:'User'})
    approvedBy:User
}

export const RequestSchema = SchemaFactory.createForClass(Request)