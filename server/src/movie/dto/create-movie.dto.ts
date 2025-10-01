import { IsString, IsInt, IsUrl } from 'class-validator';

export class CreateMovieDto {
  @IsString()
  title: string;

  @IsInt()
  publishingYear: number;

  @IsUrl()
  poster: string;
}
