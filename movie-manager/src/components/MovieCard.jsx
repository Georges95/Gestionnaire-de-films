function MovieCard({
  id,
  title,
  rating,
  seen,
  deleteMovie,
  toggleSeen,
}) {
  return (
    <div>
      <h2>{title}</h2>

      <p>⭐ {rating}/5</p>

      <p>Vu : {seen ? "Oui" : "Non"}</p>

      <button onClick={() => toggleSeen(id)}>
        {seen ? "Marquer comme non vu" : "Marquer comme vu"}
      </button>

      <button onClick={() => deleteMovie(id)}>
        Supprimer
      </button>
    </div>
  );
}

export default MovieCard;