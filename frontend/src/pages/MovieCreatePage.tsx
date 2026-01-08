import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { createMovie, Movie } from '../api/movies';
import { useNavigate, Link } from 'react-router-dom';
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

const MovieCreatePage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm<FormData>({
    defaultValues: {
      titulo: '',
      descricao: '',
      ano_lancamento: new Date().getFullYear(),
      genero: '',
      url_poster: '',
      url_trailer: ''
    }
  });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    setLoading(true);
    setSubmissionError(null);

    const movieDataToCreate: Movie = {
      ...data,
      // Garante que o ano_lancamento é um número, conforme esperado pelo Backend
      ano_lancamento: Number(data.ano_lancamento), 
    };

    try {
      await createMovie(movieDataToCreate);
      navigate('/'); // Volta para a lista após a criação
    } catch (err) {
      setSubmissionError('Erro ao cadastrar filme. Verifique a conexão e os dados.');
      console.error("Erro ao cadastrar filme:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Cadastrar Novo Filme
      </Typography>

      {submissionError && (
        <Typography color="error" sx={{ mb: 2 }}>
          {submissionError}
        </Typography>
      )}

      {/* Box para aplicar espaçamento uniforme ao redor do formulário */}
      <Box 
        component="form" 
        onSubmit={handleSubmit(onSubmit)} 
        sx={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: 3, // Espaçamento entre os campos
          p: 3, // Padding interno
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

        {/* 2. DESCRIÇÃO (Usando multiline para textarea) */}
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
            disabled={loading}
            startIcon={loading ? <CircularProgress size={20} color="inherit" /> : null}
          >
            {loading ? 'Cadastrando...' : 'Cadastrar Filme'}
          </Button>

          {/* Botão Cancelar (MUI Link) */}
          <Button 
            variant="outlined" 
            component={Link} 
            to="/"
            color="secondary"
          >
            Cancelar
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default MovieCreatePage;

