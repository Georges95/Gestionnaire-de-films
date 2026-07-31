import MovieCard from "./MovieCard";

function MovieList() {

  const movies = [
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