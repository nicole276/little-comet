
"use client";

import { useState } from "react";
import StarSky from "./components/StarSky";
import StarBackground from "./components/StarBackground";

export default function Home() {
  const [started, setStarted] = useState(false);

  return (
    <main className="welcome">
      <StarBackground />

      {!started ? (
        <div className="welcome-content">
          <p className="eyebrow">UN REGALO PARA NOSOTROS</p>

          <h1>
            Entre estrellas
            <br />
            y canciones
          </h1>

          <div className="ornament">✧ ⋆ ✧</div>

          <p className="description">
            Nueve meses, mil recuerdos y una historia
            que apenas comienza.
          </p>

          <button
            className="start-button"
            onClick={() => setStarted(true)}
          >
            Comenzar nuestro viaje <span>✧</span>
          </button>

          <p className="small-note">
            Hecho con mucho amor, para ti.
          </p>
        </div>
      ) : (
        <>
          <StarSky />
        </>
      )}
    </main>
  );
}
