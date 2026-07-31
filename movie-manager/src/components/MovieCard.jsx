function MovieCard(props) {
  return (
    <div>
      <h2>{props.title}</h2>
      <p>⭐ {props.rating}/5</p>
      <p>Vu : {props.seen ? "Oui" : "Non"}</p>
    </div>
  );
}

export default MovieCard;