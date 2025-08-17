import "./hero.css";
import { useState, useEffect } from "react";
function Hero() {
  const image = [
    "img5.jpg",
    "img6.jpg",
    "img7.jpg",
    "img8.jpg",
    "img2.jpg",
    "img1.jpg",
    "img3.jpg",
    "img4.jpg",
  ];

  const [index, setIndex] = useState(0);

  function forward() {
    setIndex((prev) => (prev + 1) % image.length);
  }

  function backward() {
    setIndex((prev) => (prev - 1 + image.length) % image.length);
  }

  useEffect(() => {
    const timer = setInterval(() => {
      forward();
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="hero">
      <button id="button1" onClick={backward}>
        ❮
      </button>
      <img src={image[index]} />
      <button id="button2" onClick={forward}>
        ❯
      </button>
    </div>
  );
}

export default Hero;
