import { IsDateString, IsInt, IsOptional, IsString, Min } from 'class-validator';
export class CreateEventDto {
  @IsString() title!: string;
  @IsOptional() @IsString() description?: string;
  @IsDateString() startAt!: string;
  @IsOptional() @IsDateString() endAt?: string;
  @IsString() venueId!: string;
  @IsInt() @Min(0) capacity!: number;
}
