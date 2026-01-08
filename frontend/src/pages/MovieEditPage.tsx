import React, { useEffect, useState } from 'react';
import { getMovieById, updateMovie, Movie } from '../api/movies';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useForm, SubmitHandler } from 'react-hook-form';
import { 
  Container, 
  Typography, 
  TextField, 
  Button, 
  Box,
  CircularProgress // Para o estado de loading
} from '@mui/material';

// Definição da interface dos dados do formulário
interface FormData {
  titulo: string;
  descricao: string;
  ano_lancamento: number; 
  genero: string;
  url_poster: string;
  url_trailer: string; 
}

const MovieEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const { 
    register, 
    handleSubmit, 
    formState: { errors },
    reset // Função crucial para definir os valores iniciais
  } = useForm<FormData>();

  useEffect(() => {
    const fetchMovie = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const data = await getMovieById(parseInt(id, 10));
        
        // PREENCHE O FORMULÁRIO COM OS DADOS DO FILME
        reset({
            titulo: data.titulo,
            descricao: data.descricao,
            // O valor deve ser numérico para o useForm (embora o input seja texto)
            ano_lancamento: data.ano_lancamento, 
            genero: data.genero,
            url_poster: data.url_poster,
            url_trailer: data.url_trailer || '' // Garante string vazia se for null
        });

      } catch (err) {
        setError('Erro ao carregar filme para edição. Ele pode não existir.');
        console.error("Erro ao buscar filme para edição:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id, reset]);

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    if (!id) return;
    setSaving(true);
    setError(null);

    const movieDataToUpdate: Movie = {
        ...data,
        ano_lancamento: Number(data.ano_lancamento),
    };
    
    try {
      await updateMovie(parseInt(id, 10), movieDataToUpdate); 
      navigate(`/details/${id}`); // Ir para detalhes após editar
    } catch (err) {
      setError('Erro ao atualizar filme. Verifique os dados e tente novamente.');
      console.error("Erro ao atualizar filme:", err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Typography variant="h6" align="center" sx={{ mt: 4 }}>Carregando dados do filme...</Typography>;
  }

  if (error) {
    return <Typography color="error" align="center" sx={{ mt: 4 }}>{error}</Typography>;
  }

  if (!id) {
    return <Typography color="error" align="center" sx={{ mt: 4 }}>ID do filme não fornecido.</Typography>;
  }


  return (
    <Container maxWidth="sm" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Editar Filme: ID {id}
      </Typography>

      <Box 
        component="form" 
        onSubmit={handleSubmit(onSubmit)} 
        sx={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: 3, 
          p: 3, 
          border: '1px solid #ccc', 
          borderRadius: 2 
        }}
      >
        
        {/* 1. TÍTULO */}
        <TextField
          fullWidth
          label="Título"
          variant="outlined"
          error={!!errors.titulo}
          helperText={errors.titulo?.message}
          {...register("titulo", { 
            required: "O título é obrigatório.",
            minLength: { value: 3, message: "Mínimo de 3 caracteres." }
          })} 
        />

        {/* 2. DESCRIÇÃO */}
        <TextField
          fullWidth
          label="Descrição"
          variant="outlined"
          multiline
          rows={3}
          error={!!errors.descricao}
          helperText={errors.descricao?.message}
          {...register("descricao")} 
        />

        {/* 3. ANO DE LANÇAMENTO */}
        <TextField
          fullWidth
          label="Ano de Lançamento"
          variant="outlined"
          type="number"
          error={!!errors.ano_lancamento}
          helperText={errors.ano_lancamento?.message}
          {...register("ano_lancamento", { 
            required: "O ano de lançamento é obrigatório.",
            min: { value: 1900, message: "Ano inválido (mínimo 1900)." },
            max: { value: new Date().getFullYear() + 1, message: "O ano não pode ser futuro." },
            valueAsNumber: true 
          })} 
        />

        {/* 4. GÊNERO */}
        <TextField
          fullWidth
          label="Gênero"
          variant="outlined"
          error={!!errors.genero}
          helperText={errors.genero?.message}
          {...register("genero", { 
            required: "O gênero é obrigatório.",
          })}
        />

        {/* 5. URL DO POSTER */}
        <TextField
          fullWidth
          label="URL do Poster"
          variant="outlined"
          error={!!errors.url_poster}
          helperText={errors.url_poster?.message || "A URL deve começar com http:// ou https://."}
          {...register("url_poster", {
            pattern: {
              value: /^https?:\/\/.*/,
              message: "A URL deve começar com http:// ou https://."
            }
          })}
        />
        
        {/* 6. URL DO TRAILER */}
        <TextField
          fullWidth
          label="URL do Trailer (YouTube)"
          variant="outlined"
          error={!!errors.url_trailer}
          helperText={errors.url_trailer?.message || "Opcional: URL do YouTube (http/https)."}
          {...register("url_trailer", {
            pattern: {
              value: /^https?:\/\/.*/,
              message: "A URL deve começar com http:// ou https://."
            }
          })} 
        />

        <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
          {/* Botão de Submissão */}
          <Button 
            type="submit" 
            variant="contained" 
            color="primary" 
            disabled={saving}
            startIcon={saving ? <CircularProgress size={20} color="inherit" /> : null}
          >
            {saving ? 'Salvando...' : 'Salvar Alterações'}
          </Button>

          {/* Botão Cancelar (MUI Link) */}
          <Button 
            variant="outlined" 
            component={Link} 
            to={`/details/${id}`}
            color="secondary"
          >
            Cancelar
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default MovieEditPage;