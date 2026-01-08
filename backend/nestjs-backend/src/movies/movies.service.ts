import { Inject, Injectable } from '@nestjs/common';
import * as mysql from 'mysql2/promise'; // Importar Pool do mysql2/promise
import { DATABASE_CONNECTION } from '../database/database.constants';

@Injectable()
export class MoviesService {
  constructor(
    @Inject(DATABASE_CONNECTION) private connection: mysql.Pool, // Injeta o pool de conexão
  ) { }

  // GET /movies
  async findAll() {
    const [rows] = await this.connection.query('SELECT *, url_trailer FROM filmes');
    return rows;
  }
  // POST /movies
  async create(movieData: any) {
    const { titulo, descricao, ano_lancamento, genero, url_poster, url_trailer } = movieData;
    const [result] = await this.connection.query(
      'INSERT INTO filmes (titulo, descricao, ano_lancamento, genero, url_poster, url_trailer) VALUES (?, ?, ?, ?, ?, ?)',
      [titulo, descricao, ano_lancamento, genero, url_poster, url_trailer],
    );
    return (result as any).insertId;
  }

  // GET /movies/:id
  async findOne(id: number): Promise<any> {
    const [rows] = await this.connection.query('SELECT *, url_trailer FROM filmes WHERE id = ?', [id])
    // Retorna a primeira linha, ou undefined se não encontrar
    return rows[0];
  }

  // PUT /movies/:id
  async update(id: number, movieData: any): Promise<any> {
    const { titulo, descricao, ano_lancamento, genero, url_poster, url_trailer } = movieData;

    const [result] = await this.connection.query(
      'UPDATE filmes SET titulo = ?, descricao = ?, ano_lancamento = ?, genero = ?, url_poster = ?, url_trailer = ? WHERE id = ?',
      [titulo, descricao, ano_lancamento, genero, url_poster, url_trailer, id]
    );

    // Retorna o resultado da operação, incluindo o número de linhas afetadas
    return result;
  }

  // DELETE /movies/:id
  async remove(id: number): Promise<any> {
    const [result] = await this.connection.query('DELETE FROM filmes WHERE id = ?', [id]);
    return result;
  }

} // <-- Fechamento da classe