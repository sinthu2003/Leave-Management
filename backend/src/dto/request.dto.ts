import { Type } from "class-transformer";
import { IsNotEmpty, IsOptional, IsString } from "class-validator";
import { Types } from "mongoose";

export class RequestDto{
    @Type(()=>Date)
    @IsNotEmpty()
    from_date:Date

    @Type(()=>Date)
    @IsNotEmpty()
    to_date:Date

    @IsNotEmpty() @IsString()
    reason:string

    @IsNotEmpty() @IsString()
    type:string

    @IsNotEmpty() @IsString()
    status:string

    @IsOptional()
    userId:Types.ObjectId

    @IsOptional()
    approvedBy:Types.ObjectId
}