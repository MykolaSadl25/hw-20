import { useContext } from "react";

import SearchBar from "./components/SearchBar/SearchBar";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import Modal from "./components/Modal/Modal.jsx";

import { ImageContext } from "./context/ImageContext.jsx";
import "./App.css";

function App() {
  const { selectedImage, setSelectedImage } = useContext(ImageContext);

  const handleClose = () => {
    setSelectedImage(null);
  };

  return (
    <>
      <SearchBar />
      <ImageGallery />
      {selectedImage && <Modal image={selectedImage} onClose={handleClose} />}
    </>
  );
}

export default App;
