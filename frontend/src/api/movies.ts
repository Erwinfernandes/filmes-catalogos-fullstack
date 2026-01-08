import axios from 'axios';

const API_URL = 'http://localhost:3000/movies'; // URL do seu backend NestJS

export interface Movie {
  id?: number;
  titulo: string;
  descricao: string;
  ano_lancamento: number;
  genero: string;
  url_poster: string;
  url_trailer?: string;
}

export const getMovies = async (): Promise<Movie[]> => {
  const response = await axios.get<Movie[]>(API_URL);
  return response.data;
};

export const getMovieById = async (id: number): Promise<Movie> => {
  const response = await axios.get<Movie>(`${API_URL}/${id}`);
  return response.data;
};

export const createMovie = async (movie: Movie): Promise<Movie> => {
  const response = await axios.post<Movie>(API_URL, movie);
  return response.data;
};

export const updateMovie = async (id: number, movie: Movie): Promise<Movie> => {
  const response = await axios.put<Movie>(`${API_URL}/${id}`, movie);
  return response.data;
};

export const deleteMovie = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};