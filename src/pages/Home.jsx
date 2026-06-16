import { useEffect, useRef } from "react";
import gsap from "gsap";
import confetti from "canvas-confetti";
import { useNavigate } from "react-router-dom";
import davar from "../assets/birthday/davar.png";


export default function Home() {
  const title = useRef();
  const img = useRef();
  const btn = useRef();
  const nav = useNavigate();

  useEffect(() => {
    gsap.from(title.current, {
      y: -60,
      opacity: 0,
      duration: 1,
    });

    gsap.from(img.current, {
      scale: 0,
      duration: 1,
      delay: 0.3,
    });

    gsap.from(btn.current, {
      y: 40,
      opacity: 0,
      duration: 1,
      delay: 0.6,
    });

    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
    });
  }, []);

  return (
    <div className="home">
      <h1 ref={title}> Happy Birthday Davar </h1>
      <br />
      <h2>PLEASE DO NOT PUT RADIUM ON THE CAKE</h2>
      <h4>OR don't eat the one with radium on it</h4>

      <img
        ref={img}
        src={davar}
        className="birthday-img"
      />

      <button ref={btn} onClick={() => nav("/builder")}>
        Start Building
      </button>
    </div>
  );
}