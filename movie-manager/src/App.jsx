import { useState } from "react";
import Header from "./components/Header";
import MovieForm from "./components/MovieForm";
import MovieList from "./components/MovieList";

function App() {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Inception",
      rating: 5,
      seen: true,
    },
    {
      id: 2,
      title: "Interstellar",
      rating: 4,
      seen: true,
    },
    {
      id: 3,
      title: "Avatar",
      rating: 3,
      seen: false,
    },
  ]);

  // Ajoute un nouveau film
  const addMovie = (title, rating) => {
    const newMovie = {
      id: Date.now(),
      title,
      rating,
      seen: false,
    };

    setMovies([...movies, newMovie]);
  };

  // Supprime un film
  const deleteMovie = (id) => {
    setMovies(movies.filter((movie) => movie.id !== id));
  };

  return (
    <>
      <Header />

      <MovieForm addMovie={addMovie} />

      <MovieList
        movies={movies}
        deleteMovie={deleteMovie}
      />
    </>
  );
}

export default App;