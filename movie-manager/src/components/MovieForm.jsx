import { useState } from "react";

function MovieForm() {

  const [title, setTitle] = useState("");
  const [rating, setRating] = useState(1);

  return (
    <form>
      <input
        type="text"
        placeholder="Titre du film"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <input
        type="number"
        min="1"
        max="5"
        value={rating}
        onChange={(event) => setRating(Number(event.target.value))}
      />

      <button>
        Ajouter
      </button>
    </form>
  );
}

export default MovieForm;