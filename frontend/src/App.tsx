import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import MovieListPage from './pages/MovieListPage';
import MovieCreatePage from './pages/MovieCreatePage';
import MovieEditPage from './pages/MovieEditPage';
import MovieDetailPage from './pages/MovieDetailPage';
import logo from './logo.svg';
import './App.css'; // estilo de aplicação

function App() {
  return (
    <Router>
      <div className="app-container">
        <header className="app-header">
          <h1>Catálogo de Filmes</h1>
          <nav>
            <Link to="/" className="nav-link">Listagem</Link>
            <Link to="/create" className="nav-link">Cadastrar Novo Filme</Link>
          </nav>
        </header>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<MovieListPage />} />
            <Route path="/create" element={<MovieCreatePage />} />
            <Route path="/edit/:id" element={<MovieEditPage />} />
            <Route path="/details/:id" element={<MovieDetailPage />} />
            {/* Opcional: Rota para 404 Not Found */}
            <Route path="*" element={<div>404 - Página Não Encontrada</div>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
