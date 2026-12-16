
"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

const BASE_PATH =
  process.env.NODE_ENV === "production" ? "/little-comet" : "";

const photos = [
  `${BASE_PATH}/concierto/foto1.jpg`,
  `${BASE_PATH}/concierto/foto2.jpg`,
  `${BASE_PATH}/concierto/foto3.jpg`,
  `${BASE_PATH}/concierto/foto4.jpg`,
  `${BASE_PATH}/concierto/foto5.jpg`,
  `${BASE_PATH}/concierto/foto6.jpg`,
  `${BASE_PATH}/concierto/foto7.jpg`,
];

export default function ConcertSection() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const router = useRouter();

  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.error("No se pudo reproducir la canción:", error);
      }
    } else {
      audio.pause();
    }
  };

  return (
    <section className="concert-section">
      <div className="concert-header">
        <span className="concert-star">✦</span>

        <p className="concert-subtitle">
          UN RECUERDO PARA SIEMPRE
        </p>

        <h2>Nuestro primer concierto</h2>

        <p className="concert-intro">
          Una noche, una canción y un recuerdo que siempre
          tendrá un lugar especial en nuestra historia.
        </p>
      </div>

      <div className="concert-dedication">
        <p>
          De todas las experiencias que hemos compartido,
          nuestro primer concierto juntos tiene un lugar
          especial en mi corazón.
        </p>

        <p>
          No fue solamente escuchar música, fue compartir
          una noche diferente, reírnos, tomarnos fotografías
          y guardar momentos que hoy puedo volver a mirar
          con una sonrisa.
        </p>

        <p>
          Y si algún día volvemos a escuchar aquella canción,
          quiero que recordemos que esa noche también fue
          parte de nuestra historia.
        </p>

        <span>Con cariño, para nosotros. 💜</span>
      </div>

      <div className="concert-music">
        <p className="music-label">LA CANCIÓN DE AQUELLA NOCHE</p>

        <h3>Daría La Vida Por Ti</h3>
        <p>Hebert Vargas</p>

        <audio
          ref={audioRef}
          src={`${BASE_PATH}/music/Daria-La-Vida-Por-Ti.m4a`}
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
        />

        <button
          className="concert-play-button"
          onClick={toggleMusic}
        >
          {isPlaying ? "Ⅱ Pausar canción" : "▶ Escuchar canción"}
        </button>
      </div>

      <div className="concert-gallery">
        <p className="gallery-subtitle">PEQUEÑOS INSTANTES</p>

        <h3>Una noche para recordar</h3>

        <p className="gallery-hint">
          Toca cada fotografía para verla de cerca ✨
        </p>

        <div className="polaroid-gallery">
          {photos.map((photo, index) => (
            <button
              className="polaroid"
              key={photo}
              type="button"
              onClick={() => setSelectedPhoto(photo)}
              aria-label={`Ampliar fotografía ${index + 1}`}
            >
              <img
                src={photo}
                alt={`Recuerdo del concierto ${index + 1}`}
              />

              <span>Recuerdo #{index + 1} ✨</span>
            </button>
          ))}
        </div>
      </div>

      <div className="concert-letter-invitation">
        <span>✧ ⋆ ✧</span>

        <h3>Y todavía tengo algo más para ti...</h3>

        <p>
          Hay palabras que no caben en una canción
          ni en una fotografía. Por eso, guardé
          unas especialmente para ti.
        </p>

        <button
          className="concert-letter-button"
          onClick={() => router.push("/carta")}
        >
          Leer algo que escribí para ti 💌
        </button>
      </div>

      {selectedPhoto && (
        <div
          className="photo-lightbox"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="photo-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="photo-close"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Cerrar fotografía"
            >
              ×
            </button>

            <img
              src={selectedPhoto}
              alt="Fotografía de nuestro primer concierto"
            />

            <p>Un recuerdo que siempre guardaré. 💜</p>
          </div>
        </div>
      )}
    </section>
  );
}
