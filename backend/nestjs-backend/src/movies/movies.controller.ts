import { Controller, Get, Post, Body, Put, HttpCode, HttpStatus, Param, NotFoundException, ParseIntPipe, Delete } from '@nestjs/common';
import { MoviesService } from './movies.service';

@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) { }

  // ... (Sua Rota POST /movies)
  @Post()
  @HttpCode(HttpStatus.CREATED) // Retorna 201 Created
  async create(@Body() createMovieDto: any) {
    if (!createMovieDto.titulo || !createMovieDto.ano_lancamento) {
      throw new Error('Título e ano de lançamento são obrigatórios.'); 
    }
    const id = await this.moviesService.create(createMovieDto);
    return { id, message: 'Filme cadastrado com sucesso!' };
  }
  // ... (Sua Rota GET /movies)

  @Get()
  findAll() {
    return this.moviesService.findAll();
  }

  // Rota: GET /movies/:id (Detalhes/Carregamento para Edição)
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const movie = await this.moviesService.findOne(id);
    if (!movie) {
      throw new NotFoundException(`Filme com ID ${id} não encontrado.`);
    }
    return movie;
  } 

  // Rota: PUT /movies/:id (Atualização)
  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() movieData: any, // Captura os dados enviados pelo formulário
  ) {
    const result = await this.moviesService.update(id, movieData);

    // O ideal é retornar o filme atualizado ou um status de sucesso
    return { success: true, affectedRows: result.affectedRows };
  } // <-- CHAVE DE FECHAMENTO CORRETA DO update

  // Rota: DELETE /movies/:id (Exclusão)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT) // Retorna 204 No Content
  async remove(@Param('id', ParseIntPipe) id: number) {
      await this.moviesService.remove(id);
      // O service deve lidar com a exclusão. Não precisa retornar nada para 204.
      // Se você quiser verificar se afetou 1 linha, faça a verificação aqui.
  } 

} // <-- CHAVE DE FECHAMENTO DA CLASSE