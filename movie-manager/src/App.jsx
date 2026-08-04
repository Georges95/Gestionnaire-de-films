import { useState } from "react";
import Header from "./components/Header";
import MovieList from "./components/MovieList";
import MovieForm from "./components/MovieForm";

function App() {
  
  const addMovie = (title, rating) => {
  const newMovie = {
    id: Date.now(),
    title,
    rating,
    seen: false,
  };

  setMovies([...movies, newMovie]);
};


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

  return (
    <>
      <Header />
      <MovieForm />
      <MovieList movies={movies} />
    </>
  );
}

export default App;