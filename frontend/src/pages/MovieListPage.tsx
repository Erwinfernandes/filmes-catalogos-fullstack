import React, { useEffect, useState } from 'react';
import { getMovies, deleteMovie, Movie } from '../api/movies';
import { Link, useNavigate } from 'react-router-dom';

const MovieListPage: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // Defina quantos itens por página você quer

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const data = await getMovies();
        setMovies(data);
      } catch (err) {
        setError('Erro ao carregar filmes. Tente novamente.');
        console.error("Erro ao buscar filmes:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  const handleDelete = async (id: number | undefined) => {
    if (id === undefined) return;
    if (window.confirm('Tem certeza que deseja deletar este filme?')) {
      try {
        await deleteMovie(id);
        setMovies(movies.filter(movie => movie.id !== id));
      } catch (err) {
        setError('Erro ao deletar filme. Tente novamente.');
        console.error("Erro ao deletar filme:", err);
      }
    }
  };

  const filteredMovies = movies.filter(movie =>
    movie.titulo.toLowerCase().includes(searchTerm.toLowerCase())
)
// 2. Calcula a paginação
const totalPages = Math.ceil(filteredMovies.length / itemsPerPage);
const startIndex = (currentPage - 1) * itemsPerPage;
const endIndex = startIndex + itemsPerPage;

// 3. Obtém os filmes para exibir na página atual
const moviesToDisplay = filteredMovies.slice(startIndex, endIndex);

// 4. Função para mudar de página
const goToPage = (pageNumber: number) => {
  if (pageNumber > 0 && pageNumber <= totalPages) {
    setCurrentPage(pageNumber);
  }
}
  if (loading) {
    return <div className="loading-message">Carregando filmes...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div>
      <h2>Lista de Filmes ({filteredMovies.length} resultados)</h2>
      {/* 💡 CAMPO DE BUSCA */}
    <input
      type="text"
      placeholder="Buscar por título..."
      value={searchTerm}
      onChange={(e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1); // Volta para a primeira página ao buscar
      }}
      className="search-input" // Adicione uma classe para estilização
      style={{ padding: '10px', margin: '15px 0', width: '300px', border: '1px solid #ccc', borderRadius: '4px' }}
    />

    {filteredMovies.length === 0 && searchTerm === '' ? (
      <p>Nenhum filme cadastrado. <Link to="/create">Cadastre um novo filme</Link>!</p>
    ) : filteredMovies.length === 0 && searchTerm !== '' ? (
      <p>Nenhum filme encontrado para "{searchTerm}".</p>
    ) : (
      <>
        {/* 💡 RENDERIZA A LISTA PAGINADA E FILTRADA */}
        <ul className="movie-list">
          {moviesToDisplay.map(movie => (
            <li key={movie.id} className="movie-item">
              {/* ... seu conteúdo existente do <li> aqui ... */}
              <div>
                <h3>{movie.titulo} ({movie.ano_lancamento})</h3>
                <p>Gênero: {movie.genero}</p>
              </div>
              <div className="movie-actions">
                <Link to={`/details/${movie.id}`} className="btn-secondary">Ver Detalhes</Link>
                <Link to={`/edit/${movie.id}`} className="btn-primary">Editar</Link>
                <button onClick={() => handleDelete(movie.id)} className="btn-danger">Deletar</button>
              </div>
            </li>
          ))}
        </ul>

        {/* 💡 CONTROLES DE PAGINAÇÃO */}
        <div className="pagination-controls" style={{ marginTop: '20px', textAlign: 'center' }}>
          
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="btn-pagination"
            style={{ marginRight: '10px', padding: '8px 15px' }}
          >
            Anterior
          </button>
          
          <span style={{ margin: '0 10px' }}>
            Página {currentPage} de {totalPages}
          </span>
          
          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages || totalPages === 0}
            className="btn-pagination"
            style={{ marginLeft: '10px', padding: '8px 15px' }}
          >
            Próximo
          </button>
        </div>
      </>
    )}
  </div>
);
};

export default MovieListPage;