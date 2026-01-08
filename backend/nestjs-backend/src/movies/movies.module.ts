import { Module } from '@nestjs/common';
import { MoviesController } from './movies.controller';
import { MoviesService } from './movies.service';
import { DatabaseModule } from '../database/database.module'; // Importação do módulo de BD

@Module({
  imports: [DatabaseModule], // <-- Adicione o DatabaseModule aqui
  controllers: [MoviesController],
  providers: [MoviesService]
})
export class MoviesModule {}
