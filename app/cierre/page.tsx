
"use client";

import StarBackground from "../components/StarBackground";

const BASE_PATH = "/little-comet";

export default function ClosingPage() {
  return (
    <main className="closing-page">
      <StarBackground />

      <section className="closing-content">
        <p className="closing-subtitle">
          NUESTRO PEQUEÑO UNIVERSO
        </p>

        <div className="atlas-image-container">
          <img
            src={`${BASE_PATH}/cierre-estrellado/Atlas%20Star.jpeg`}
            alt="Atlas Star, nuestro cielo estrellado"
            className="atlas-image"
          />
        </div>

        <div className="closing-message">
          <span>✧ ⋆ ✧</span>

          <p>
            Y si pudiera volver al principio de esta historia,
            volvería a encontrarte.
          </p>

          <span>Con amor, siempre. 💜</span>
        </div>

        <button
          className="closing-home-button"
          onClick={() => {
            window.location.href = `${BASE_PATH}/`;
          }}
        >
          Volver a nuestro comienzo ✨
        </button>
      </section>
    </main>
  );
}
