import "./ImageGalleryItem.css";
import { useContext } from "react";
import { ImageContext } from "../../context/ImageContext";
function ImageGalleryItem({url}) {
  const {selectedImage,setSelectedImage} =useContext(ImageContext)

  const handleClick = () =>{
    setSelectedImage(url.largeImageURL)
  }

  return (
    <>
      <li className="gallery-item">
        <img onClick={handleClick} src={url.webformatURL} alt={url.tags} />
      </li>
    </>
  );
}
export default ImageGalleryItem;
