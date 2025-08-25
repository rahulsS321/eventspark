import { IsInt, IsOptional, IsString, Min } from 'class-validator';
export class CreateVenueDto {
  @IsString() name!: string;
  @IsOptional() @IsString() address?: string;
  @IsInt() @Min(0) capacity!: number;
}
