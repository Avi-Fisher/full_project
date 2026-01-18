import { IsNotEmpty, IsString ,IsNumber,Min,IsOptional, IsBoolean} from "class-validator";

export class CreateProductDto {
    @IsString()
    @IsNotEmpty()
    id: string

    @IsString()
    @IsNotEmpty()
    name: string

    @IsString()
    @IsNotEmpty()
    type: string;

    @IsNumber()
    @Min(0)
    quantity: number;

    @IsNumber()
    @Min(0.01)
    pricePerUnit: number;

    @IsOptional()
    @IsBoolean()
    hasImage: boolean;
}

