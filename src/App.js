import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import MovieList from './components/MovieList';
import MovieDetail from './components/MovieDetail';
import Header from './components/Header'; // Новый импорт
import Footer from './components/Footer'; // Новый импорт
import './App.css'; // Глобальные стили

function App() {
  return (
    <Router>
        <Header /> {/* Добавляем header */}
      <div className="App">
        <Routes>
          <Route path="/" element={<MovieList />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
        </Routes>
      </div>
        <Footer /> {/* Добавляем footer */}
    </Router>
  );
}

export default App;