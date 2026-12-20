import "./ImageGallery.css";
import Loader from "../Loader/Loader";
import { useContext } from "react";
import { ImageContext } from "../../context/ImageContext";
import Button from "../Button/Button";
import ImageGalleryItem from "../ImageGalleryItem/ImageGalleryItem"

function ImageGallery() {
    const {images,isLoading,error,loadMoreImages}=useContext(ImageContext)
    if (error) {
        return <p>{error}</p>
    }
    return(
        <>
        {isLoading && <Loader/>}
        <ul className="gallery">
            {images.map(image=>{
            return(
                <ImageGalleryItem 
                key={image.id} 
                url={image}/>
            )
        })}</ul>
        {images.length > 0 && !isLoading && <Button onClick={loadMoreImages}/>}
        </>
    )
}
export default ImageGallery