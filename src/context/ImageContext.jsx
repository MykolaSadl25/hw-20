import { createContext, useState, useCallback, useMemo } from "react";

export const ImageContext = createContext();

export function ImageProvider({ children }) {
  const [images, setImages] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const searchImages = useCallback(async (searchQuery) => {
    setIsLoading(true);
    setError(null);
    setImages([]);
    setQuery(searchQuery);
    setPage(1);
    try {
      const API_KEY = import.meta.env.VITE_API_KEY;
      const params = new URLSearchParams({
        key: API_KEY,
        q: searchQuery,
        page: 1,
        image_type: "photo",
        orientation: "horizontal",
        per_page: 12,
      });

      const res = await fetch(`https://pixabay.com/api/?${params}`);
      if (!res.ok) {
        throw new Error("An error occured when fetching images");
      }

      const data = await res.json();
      setImages(data.hits);
      setError(null);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadMoreImages = useCallback(async () => {
    const nextPage = page + 1;
    setIsLoading(true);
    setError(null);
    try {
      const API_KEY = import.meta.env.VITE_API_KEY;
      const params = new URLSearchParams({
        key:API_KEY,
        q: query,
        page: nextPage,
        image_type: "photo",
        orientation: "horizontal",
        per_page: 12,
      });
      const res = await fetch(`https://pixabay.com/api/?${params}`);
      if (!res.ok) {
        throw new Error("An error occured when fetching images");
      }

      const data = await res.json();
      setImages((prev) => [...prev, ...data.hits]);
      setPage(nextPage);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }, [page, query]);

  const contextValue = useMemo(() => {
    return {
      images,
      setImages,
      query,
      setQuery,
      page,
      setPage,
      isLoading,
      setIsLoading,
      error,
      setError,
      selectedImage,
      setSelectedImage,
      searchImages,
      loadMoreImages,
    };
  }, [images, query, page, isLoading, error, selectedImage]);

  return (
    <ImageContext.Provider value={contextValue}>
      {children}
    </ImageContext.Provider>
  );
}
