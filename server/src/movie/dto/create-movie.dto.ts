import { IsString, IsInt, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
export class CreateMovieDto {
  @IsString()
  title: string;

  @Type(() => Number)
  @IsInt()
  publishingYear: number;

  @IsOptional()
  @IsString()
  poster?: string;
}
