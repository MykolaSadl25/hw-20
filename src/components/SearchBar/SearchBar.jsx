import "./SearchBar.css";
import { useContext, useState } from "react";
import { ImageContext } from "../../context/ImageContext";
function SearchBar() {
  const { searchImages } = useContext(ImageContext);

  const [search, setSearch] = useState("");

  const handleSubmit = (evt) => {
    evt.preventDefault();
    if (search === "") {
      return;
    }
    searchImages(search);
  };
  return (
    <>
      <form className="form" onSubmit={handleSubmit}>
        <button type="submit" className="button">
          <span className="button-label">Search</span>
        </button>

        <input
          className="input"
          type="text"
          autoComplete="off"
          autoFocus
          placeholder="Search images and photos"
          onChange={(evt) => setSearch(evt.target.value)}
          value={search}
        />
      </form>
    </>
  );
}
export default SearchBar;
