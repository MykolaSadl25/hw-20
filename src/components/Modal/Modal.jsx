import { useEffect} from "react";

import "./Modal.css";


function Modal({image,onClose}) {

    useEffect(()=>{
        const handleCloseOnEsc = (evt)=>{
            if (evt.code === "Escape") {
                onClose
            }
        }
        window.addEventListener("keydown",handleCloseOnEsc)
        return ()=>{
            window.removeEventListener("keydown",handleCloseOnEsc)
        }
    },[onClose])

    const handleModalClose = (evt)=>{
        if (evt.target === evt.currentTarget) {
            onClose()
        }
    }

  return (
      <div className="overlay" onClick={handleModalClose}>
        <div className="modal">
          <img src={image} alt="" />
        </div>
      </div>
  );
}
export default Modal;
