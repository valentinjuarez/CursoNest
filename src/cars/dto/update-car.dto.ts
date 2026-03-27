import { IsOptional, IsString, IsUUID } from "class-validator";

export class UpdateCarDto {
    @IsString()
    @IsUUID()
    id: string;

    @IsOptional()
    @IsString()
    brand?: string;

    @IsOptional()
    @IsString()
    model?: string;
}