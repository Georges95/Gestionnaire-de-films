import MovieCard from "./MovieCard";

function MovieList({
  movies,
  deleteMovie,
  toggleSeen,
}) {
  return (
    <section>
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          id={movie.id}
          title={movie.title}
          rating={movie.rating}
          seen={movie.seen}
          deleteMovie={deleteMovie}
          toggleSeen={toggleSeen}
        />
      ))}
    </section>
  );
}

export default MovieList;