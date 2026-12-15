
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const BASE_PATH = "/little-comet";

const songs = [
  {
    title: "Te encontré",
    artist: "El Vega",
    reason: "Gracias por existir",
    file: "te-encontre.m4a",
    dedication: `Hay encuentros que parecen casualidad, pero terminan convirtiéndose en algo maravilloso. Entre tantas personas y tantos caminos, qué bonito que coincidimos tú y yo. Gracias por existir y por permitirme descubrir lo especial que eres. Me alegra muchísimo haberte encontrado. 💜`,
  },
  {
    title: "Vivo pensando en ti",
    artist: "Pipe Peláez",
    reason: "Gracias por apoyarme",
    file: "vivo-pensando-en-ti.m4a",
    dedication: `Gracias por estar para mí, por escucharme y por hacerme sentir acompañada incluso en los días difíciles. A veces, un pequeño detalle tuyo puede cambiar todo mi día. Quiero que sepas que valoro muchísimo cada esfuerzo que haces por mí. 💗`,
  },
  {
    title: "Morena",
    artist: "Beéle",
    reason: "Mi lugar seguro",
    file: "morena.m4a",
    dedication: `Contigo he encontrado una tranquilidad que me encanta. Me gusta poder ser yo, reírme por cualquier tontería y disfrutar hasta de los momentos más sencillos. No necesitas hacer demasiado: muchas veces, simplemente estar contigo es suficiente. 🥹`,
  },
  {
    title: "Si te interesa",
    artist: "Beéle",
    reason: "Lo que admiro de ti",
    file: "si-te-interesa.m4a",
    dedication: `Admiro tu manera de querer, tus detalles y esos esfuerzos que haces para compartir conmigo. Quizás no siempre te lo digo, pero veo y valoro cada cosita que haces. Me encanta descubrir cada día nuevas razones para admirarte. 💜`,
  },
  {
    title: "Agarra mi mano",
    artist: "Sean Paul",
    reason: "Juntos, siempre",
    file: "agarra-mi-mano.m4a",
    dedication: `Me emociona pensar en todas las aventuras y recuerdos que todavía nos esperan. No necesito que todo sea perfecto, solo quiero que sigamos caminando juntos, aprendiendo y eligiéndonos. Qué bonito es imaginar tantos momentos contigo. ❤️`,
  },
  {
    title: "Día tras día",
    artist: "Andrés Cepeda",
    reason: "Nuestra historia",
    file: "dia-tras-dia.m4a",
    dedication: `Nuestra historia está hecha de conversaciones, risas, detalles y momentos que guardo con muchísimo cariño. Me encanta mirar atrás y recordar cómo comenzó todo. Y todavía me emociona pensar en todas las páginas que nos faltan por escribir. 📖`,
  },
  {
    title: "Tiempo perdido",
    artist: "Bad Bunny",
    reason: "En los días difíciles",
    file: "tiempo-perdido.m4a",
    dedication: `Quiero estar contigo no solamente cuando todo sea bonito, sino también cuando los días pesen un poquito más. Quiero escucharte, acompañarte y recordarte que no tienes que poder con todo tú solo. También quiero ser un lugar bonito para ti. 💗`,
  },
  {
    title: "Cómo te extraño mi amor",
    artist: "Leo Dan",
    reason: "Siempre hay algo de ti en mí",
    file: "como-te-extrano.m4a",
    dedication: `A veces cualquier canción, lugar o pequeño detalle termina recordándome a ti. Te has convertido en parte de tantos momentos de mis días que hasta cuando no estás cerquita encuentro algo que me lleva a pensarte. Y sí, a veces te extraño incluso después de despedirnos. 💜`,
  },
  {
    title: "Mi sueño",
    artist: "Fonseca",
    reason: "Te elegiría otra vez",
    file: "mi-sueno.m4a",
    dedication: `Si pudiera volver al día en que nuestros caminos se cruzaron, volvería a conocerte, a vivir cada momento y a descubrir todo lo bonito que hay en ti. Estos nueve meses han sido una historia que guardo en mi corazón. Y si pudiera comenzar de nuevo, volvería a encontrarte y a elegirte. 💜`,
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
