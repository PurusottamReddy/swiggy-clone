// src/addons/PopUp.jsx
import { useEffect } from "react";
import "./popup.css"; // Don't forget to style it

function PopUp({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
      console.log("re")
    }, 1000); // Popup disappears after 1.5 seconds
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="pops">
      <div className="popup-box">
        <p>{message}</p>
    </div>
    </div>
  );
}

export default PopUp;
