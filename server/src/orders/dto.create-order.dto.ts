import { IsArray, IsEmail, IsString, IsUUID, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class Item {
  @IsString() ticketTypeId!: string;
  @Min(1) quantity!: number;
}

export class CreateOrderDto {
  @IsUUID() eventId!: string;
  @IsString() buyerName!: string;
  @IsEmail() buyerEmail!: string;
  @ValidateNested({ each: true }) @Type(() => Item) @IsArray() items!: Item[];
}
