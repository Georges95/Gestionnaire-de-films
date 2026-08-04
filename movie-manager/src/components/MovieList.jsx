import MovieCard from "./MovieCard";

function MovieList({ movies }) {
  return (
    <section>
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          title={movie.title}
          rating={movie.rating}
          seen={movie.seen}
        />
      ))}
    </section>
  );
}

export default MovieList;