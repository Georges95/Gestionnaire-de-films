import { useState } from "react";

function SearchBar({ onSearch }) {
  const [search, setSearch] = useState("");

  const handleChange = (event) => {
    const value = event.target.value;

    setSearch(value);
    onSearch(value);
  };

  return (
    <input
      type="text"
      placeholder="Rechercher un film..."
      value={search}
      onChange={handleChange}
    />
  );
}

export default SearchBar;