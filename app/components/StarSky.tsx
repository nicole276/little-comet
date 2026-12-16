
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const BASE_PATH =
  process.env.NODE_ENV === "production" ? "/little-comet" : "";

const songs = [
  {
    title: "Te encontré",
    artist: "El Vega",
    reason: "Gracias por existir",
    file: "te-encontre.m4a",
    dedication: `Entre tantas personas y tantos caminos, qué bonito que coincidimos tú y yo. No sé cómo habría sido mi historia sin encontrarte, pero sí sé que me encanta que ahora formes parte de ella. 💜`,
  },
  {
    title: "Casi un hechizo",
    artist: "Jerry Rivera",
    reason: "Lo que provocas en mí",
    file: "Casi-un-Hechizo.m4a",
    dedication: `Hay algo en ti que hace que mis días sean diferentes. Tu forma de mirarme, de abrazarme y de hacerme sonreír tiene una magia que todavía no sé explicar. ✨`,
  },
  {
    title: "Tú y yo, dos locos",
    artist: "Joan Sebastian",
    reason: "Nuestra complicidad",
    file: "Tu-Y-Yo-Dos-Locos.m4a",
    dedication: `Me encanta que podamos ser nosotros mismos, reírnos por cualquier cosa y crear nuestros propios momentos. Qué bonito encontrar a alguien con quien compartir tantas locuras. ❤️`,
  },
  {
    title: "Si te interesa",
    artist: "Beéle",
    reason: "Todo lo que quiero compartir",
    file: "si-te-interesa.m4a",
    dedication: `Quiero seguir descubriéndote, conocer cada parte de ti y compartir contigo todo eso que todavía nos falta vivir. Me interesas tú, incluso en los pequeños detalles. 💗`,
  },
  {
    title: "Entre Nos",
    artist: "Ryan Castro",
    reason: "Lo que es solamente nuestro",
    file: "Entre-Nos.m4a",
    dedication: `Me gustan nuestras miradas, nuestras conversaciones y esas pequeñas cosas que quizás nadie más entiende. Tenemos una historia que se siente muy nuestra, y eso me encanta. 🥹`,
  },
  {
    title: "Carolina",
    artist: "Karol G",
    reason: "La felicidad de tenerte",
    file: "Carolina.m4a",
    dedication: `Me haces feliz de maneras muy sencillas: con tus ocurrencias, tus detalles y esa forma tan tuya de alegrarme el día. Me encanta disfrutar la vida contigo. 💜`,
  },
  {
    title: "Día tras día",
    artist: "Andrés Cepeda",
    reason: "Elegirnos cada día",
    file: "dia-tras-dia.m4a",
    dedication: `No quiero que lo nuestro sea solamente una colección de momentos bonitos. Quiero seguir construyendo una historia contigo, con paciencia, cariño y muchas ganas de estar juntos. ❤️`,
  },
  {
    title: "Cómo te extraño mi amor",
    artist: "Leo Dan",
    reason: "Siempre estás en mis pensamientos",
    file: "como-te-extrano.m4a",
    dedication: `A veces te extraño incluso cuando acabamos de despedirnos. Te has vuelto parte de mis días y siempre encuentro alguna excusa para recordarte y sonreír. 💗`,
  },
  {
    title: "Mi sueño",
    artist: "Fonseca",
    reason: "Te elegiría otra vez",
    file: "mi-sueno.m4a",
    dedication: `Si pudiera volver al principio de nuestra historia, volvería a encontrarte y a elegirte. Estos nueve meses son apenas una parte de todo lo bonito que todavía quiero vivir contigo. 💜`,
  },
];

const positions = [
  { left: "15%", top: "18%" },
  { left: "48%", top: "12%" },
  { left: "80%", top: "23%" },
  { left: "27%", top: "42%" },
  { left: "67%", top: "43%" },
  { left: "10%", top: "70%" },
  { left: "43%", top: "76%" },
  { left: "83%", top: "72%" },
  { left: "53%", top: "54%" },
];

function formatTime(time: number) {
  if (!Number.isFinite(time)) return "0:00";

  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);

  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export default function StarSky() {
  const [selectedSong, setSelectedSong] = useState<number | null>(null);
  const [discovered, setDiscovered] = useState<number[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const router = useRouter();

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [selectedSong]);

  function openSong(index: number) {
    setSelectedSong(index);

    if (!discovered.includes(index)) {
      setDiscovered((previous) => [...previous, index]);
    }
  }

  async function togglePlayback() {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.error("No se pudo reproducir la canción:", error);
        setIsPlaying(false);
      }
    } else {
      audio.pause();
    }
  }

  function handleSeek(value: string) {
    const audio = audioRef.current;

    if (!audio) return;

    const newTime = Number(value);
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  }

  return (
    <section className="star-sky">
      <div className="sky-heading">
        <p className="eyebrow">NUESTRO PEQUEÑO UNIVERSO</p>

        <h2>Nueve estrellas, nueve razones</h2>

        <p>
          Cada estrella guarda una canción y un pedacito de nuestra historia.
          Toca una para descubrirlo.
        </p>

        <div className="progress-text">
          Has descubierto {discovered.length} de 9 estrellas ✨
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${(discovered.length / 9) * 100}%` }}
          />
        </div>
      </div>

      <div className="star-field">
        {songs.map((song, index) => (
          <button
            key={song.title}
            className={`floating-star ${
              discovered.includes(index) ? "discovered" : ""
            }`}
            style={{
              left: positions[index].left,
              top: positions[index].top,
              animationDelay: `${index * 0.25}s`,
            }}
            onClick={() => openSong(index)}
            aria-label={`Descubrir ${song.title}`}
          >
            <span className="star-symbol">✦</span>
            <span className="star-number">{index + 1}</span>
          </button>
        ))}
      </div>

      {discovered.length === 9 && (
        <div className="concert-unlock">
          <span>✧</span>

          <p>Has descubierto todas nuestras canciones.</p>

          <p>Pero todavía tenemos recuerdos por revivir...</p>

          <button
            className="start-button"
            onClick={() => router.push("/concierto")}
          >
            Revivir nuestro primer concierto 💜
          </button>
        </div>
      )}

      {selectedSong !== null && (
        <div
          className="song-modal"
          onClick={() => setSelectedSong(null)}
        >
          <div
            className="song-card"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={() => setSelectedSong(null)}
              aria-label="Cerrar"
            >
              ×
            </button>

            <span className="modal-star">✧</span>

            <p className="eyebrow">
              ESTRELLA {selectedSong + 1}
            </p>

            <h3>{songs[selectedSong].title}</h3>

            <p className="song-artist">
              {songs[selectedSong].artist}
            </p>

            <div className="modal-divider">✦</div>

            <p className="reason-label">
              UNA DE MIS RAZONES
            </p>

            <h4>{songs[selectedSong].reason}</h4>

            <p className="modal-note dedication-text">
              {songs[selectedSong].dedication}
            </p>

            <div className="music-player">
              <audio
                ref={audioRef}
                src={`${BASE_PATH}/music/${songs[selectedSong].file}`}
                preload="metadata"
                onLoadedMetadata={(event) =>
                  setDuration(event.currentTarget.duration)
                }
                onTimeUpdate={(event) =>
                  setCurrentTime(event.currentTarget.currentTime)
                }
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
              />

              <button
                className="player-button"
                onClick={togglePlayback}
                aria-label={isPlaying ? "Pausar canción" : "Reproducir canción"}
              >
                {isPlaying ? "Ⅱ" : "▶"}
              </button>

              <div className="player-timeline">
                <input
                  type="range"
                  min="0"
                  max={duration || 0}
                  step="0.1"
                  value={Math.min(currentTime, duration || 0)}
                  onChange={(event) => handleSeek(event.target.value)}
                  disabled={!duration}
                  aria-label="Avance de la canción"
                />

                <div className="player-times">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>
            </div>

            <button
              className="start-button"
              onClick={() => setSelectedSong(null)}
            >
              Seguir explorando ✨
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
