import MovieCard from "./MovieCard";

function MovieList({ movies, deleteMovie }) {
  return (
    <section>
      {movies.map((movie) => (
        <MovieCard
  key={movie.id}
  title={movie.title}
  rating={movie.rating}
  seen={movie.seen}
  id={movie.id}
  deleteMovie={deleteMovie}
/>
      ))}
    </section>
  );
}

export default MovieList;