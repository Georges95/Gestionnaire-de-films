import { useEffect, useState } from "react";

import Header from "./components/Header";
import MovieForm from "./components/MovieForm";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";

function App() {
  const [movies, setMovies] = useState(() => {
    const savedMovies = localStorage.getItem("movies");

    if (savedMovies) {
      return JSON.parse(savedMovies);
    }

    return [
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
    ];
  });

  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "movies",
      JSON.stringify(movies)
    );
  }, [movies]);

  const addMovie = (title, rating) => {
    const newMovie = {
      id: Date.now(),
      title,
      rating,
      seen: false,
    };

    setMovies([...movies, newMovie]);
  };

  const deleteMovie = (id) => {
    setMovies(
      movies.filter((movie) => movie.id !== id)
    );
  };

  const toggleSeen = (id) => {
    const updatedMovies = movies.map((movie) => {
      if (movie.id === id) {
        return {
          ...movie,
          seen: !movie.seen,
        };
      }

      return movie;
    });

    setMovies(updatedMovies);
  };

  const handleSearch = (value) => {
    setSearch(value);
  };

  const filteredMovies = movies.filter((movie) =>
    movie.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <Header />

      <MovieForm addMovie={addMovie} />

      <SearchBar onSearch={handleSearch} />

      <MovieList
        movies={filteredMovies}
        deleteMovie={deleteMovie}
        toggleSeen={toggleSeen}
      />
    </>
  );
}

export default App;