function MovieCard({
  id,
  title,
  rating,
  seen,
  deleteMovie,
}) {
  return (
    <div>
      <h2>{title}</h2>

      <p>⭐ {rating}/5</p>

      <p>Vu : {seen ? "Oui" : "Non"}</p>

      <button onClick={() => deleteMovie(id)}>
        Supprimer
      </button>
    </div>
  );
}

export default MovieCard;