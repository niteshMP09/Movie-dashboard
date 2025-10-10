import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';

@Injectable()
export class MovieService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateMovieDto) {
    return this.prisma.movie.create({ data: { ...data } });
  }
  async findAll() {
    const movies = await this.prisma.movie.findMany();
    return movies.map((m) => ({
      ...m,
      posterUrl: m.poster ? `http://localhost:3000${m.poster}` : undefined,
      year: m.publishingYear, // map publishingYear to year for frontend
    }));
  }
  findOne(id: number) {
    return this.prisma.movie.findUnique({ where: { id } });
  }

  update(id: number, data: UpdateMovieDto) {
    return this.prisma.movie.update({
      where: { id },
      data: { ...data },
    });
  }

  remove(id: number) {
    return this.prisma.movie.delete({ where: { id } });
  }
}
