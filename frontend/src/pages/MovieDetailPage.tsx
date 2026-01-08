import React, { useEffect, useState } from 'react';
import { getMovieById, Movie } from '../api/movies';
import { useParams, Link } from 'react-router-dom';
import { 
  Container, 
  Typography, 
  Button, 
  Box, 
  CircularProgress, 
  Card, 
  CardContent, 
  CardMedia 
} from '@mui/material';

// FUNÇÃO AUXILIAR: Converte a URL padrão do YouTube para a URL de embed
const getEmbedUrl = (youtubeUrl: string | undefined): string | null => {
  if (!youtubeUrl) return null;
  
  // Expressão regular para capturar o ID do vídeo (v=XXX ou /embed/XXX)
  const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = youtubeUrl.match(regex);
  
  if (match && match[1]) {
    const videoId = match[1];
    // Retorna a URL de incorporação padrão do YouTube
    return `https://www.youtube.com/embed/${videoId}`;
  }
  return null;
};

const MovieDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovie = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const data = await getMovieById(parseInt(id, 10));
        setMovie(data);
      } catch (err) {
        setError('Erro ao carregar detalhes do filme. Ele pode não existir.');
        console.error("Erro ao buscar detalhes do filme:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);

  // Calcula a URL de embed no escopo do componente
  const embedUrl = movie ? getEmbedUrl(movie.url_trailer) : null;

  if (loading) {
    return (
      // Exibição de loading com CircularProgress do MUI
      <Container maxWidth="md" sx={{ mt: 5, textAlign: 'center' }}>
        <CircularProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>Carregando detalhes do filme...</Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ mt: 5, textAlign: 'center' }}>
        <Typography color="error" variant="h6">{error}</Typography>
      </Container>
    );
  }

  if (!movie) {
    return (
      <Container maxWidth="md" sx={{ mt: 5, textAlign: 'center' }}>
        <Typography color="textSecondary" variant="h6">Filme não encontrado.</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Detalhes do Filme: {movie.titulo}
      </Typography>

      {/* Uso de Card para agrupar o conteúdo e dar um visual limpo */}
      <Card sx={{ p: 3, mb: 3 }}>
        <CardContent>
          
          {/* PLAYER DE TRAILER */}
          {embedUrl ? (
            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" gutterBottom>Trailer</Typography>
              <iframe
                width="100%"
                height="400"
                src={embedUrl}
                title={`Trailer de ${movie.titulo}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                style={{ border: 'none', borderRadius: '8px' }}
              ></iframe>
            </Box>
          ) : (
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Trailer indisponível ou URL inválida.
            </Typography>
          )}

          {/* PÔSTER */}
          {movie.url_poster && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
              <CardMedia
                component="img"
                image={movie.url_poster}
                alt={`Poster de ${movie.titulo}`}
                sx={{ 
                  maxWidth: '300px', 
                  height: 'auto', 
                  borderRadius: '8px',
                  objectFit: 'cover'
                }}
              />
            </Box>
          )}

          {/* DETALHES DO FILME */}
          <Box sx={{ mt: 2 }}>
            <Typography variant="body1" gutterBottom>
              <strong>Descrição:</strong> {movie.descricao}
            </Typography>
            <Typography variant="body1" gutterBottom>
              <strong>Ano de Lançamento:</strong> {movie.ano_lancamento}
            </Typography>
            <Typography variant="body1" gutterBottom>
              <strong>Gênero:</strong> {movie.genero}
            </Typography>
          </Box>
        </CardContent>
        
        {/* BOTÕES DE AÇÃO */}
        <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
          {/* Botão Editar (MUI Link) */}
          <Button 
            variant="contained" 
            color="primary" 
            component={Link} 
            to={`/edit/${movie.id}`}
          >
            Editar
          </Button>
          
          {/* Botão Voltar (MUI Link) */}
          <Button 
            variant="outlined" 
            color="secondary" 
            component={Link} 
            to="/"
          >
            Voltar para a Lista
          </Button>
          
        </Box>
      </Card>
    </Container>
  );
};

export default MovieDetailPage;