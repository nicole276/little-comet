
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function LetterSection() {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [visibleChars, setVisibleChars] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const pages = [
    [
      `No sé muy bien por dónde empezar, porque cuando se trata de escribirte todo lo que siento, parece que las palabras nunca son suficientes. Hay tantas cosas que quisiera decirte, tantos detalles que guardo en mi corazón y tantos momentos que me hacen sonreír cuando los recuerdo.`,

      `Hoy quiero aprovechar estos nueve meses para recordarte lo feliz que me hace tenerte en mi vida. Puede que para algunas personas nueve meses no parezcan tanto tiempo, pero para mí han significado muchísimo. Han sido meses de conocernos, compartir, aprender el uno del otro, crear recuerdos y descubrir lo bonito que puede ser construir algo con alguien que realmente quieres.`,

      `Quiero que sepas cuánto valoro cada cosa que haces por mí. No solamente los detalles grandes, sino también esas pequeñas acciones que quizá para ti parecen sencillas, pero que para mí significan muchísimo. Valoro tus esfuerzos, tus ganas de estar conmigo, las maneras en las que buscas hacerme feliz y cada vez que encuentras la forma de demostrarme que soy importante para ti.`,

      `Me encanta sentir que cuento contigo, que puedo compartirte mis días, mis pensamientos, mis alegrías y hasta esos momentos en los que no sé ni cómo explicar lo que me pasa. Me haces sentir querida y acompañada, y eso es algo que agradezco más de lo que a veces consigo expresar.`,

      `Y hay algo que me causa mucha ternura recordar: aquella vez que dije que yo era tu mujer. No sé si te imaginas lo bonito que fue para mí decirlo, porque salió de una manera tan natural que ni siquiera lo pensé demasiado. Creo que, en ese instante, simplemente estaba expresando lo feliz que me hace estar contigo y lo bonito que es sentir que compartimos algo tan especial. Y aunque fue una frase pequeñita, para mí tuvo un significado enorme.`,

      `También quiero que sepas que no solamente quiero estar contigo cuando todo sea bonito y sencillo. Quiero compartir contigo los días buenos, las aventuras, las risas y los momentos que nos hagan felices, pero también quiero estar cuando las cosas no salgan como esperas.`,
    ],
    [
      `Quiero estar para ti en los días bonitos, pero también en esos días en los que las cosas no salgan como esperas. Quiero escucharte cuando necesites hablar, acompañarte cuando estés cansado, celebrar contigo tus alegrías y darte un abrazo cuando el mundo se sienta un poquito pesado. Quiero que sepas que también puedes contar conmigo, que no tienes que fingir que todo está bien y que siempre voy a querer encontrar la manera de hacerte sentir acompañado. Así como tú has buscado tantas formas de hacerme feliz, yo también quiero ser alguien que te regale tranquilidad, amor y muchos motivos para sonreír.`,

      `Me gusta pensar en todas las cosas que hemos compartido: nuestras canciones, nuestras fotografías, las salidas, las conversaciones y esos momentos que poco a poco se han convertido en recuerdos especiales. Nuestro primer concierto siempre tendrá un lugar bonito en mi corazón, porque fue una de esas experiencias que quisiera guardar para volver a vivirla en mi memoria una y otra vez.`,

      `Si algo deseo es que sigamos teniendo muchas historias que contar. Que nunca nos falten motivos para reírnos, canciones que nos recuerden el uno al otro, fotografías que nos hagan viajar al pasado y momentos sencillos que terminen convirtiéndose en nuestros favoritos.`,

      `Gracias por tu paciencia, por tus esfuerzos, por tu cariño y por cada una de las formas en las que me demuestras lo que sientes. Gracias por hacerme un espacio en tu vida y por permitirme compartir esta historia contigo. Espero que nunca dudes de lo mucho que te quiero y de lo feliz que me hace caminar a tu lado.`,

      `No quiero que esta carta sea solamente una celebración de los nueve meses que llevamos juntos. También quiero que sea un recordatorio de todo lo que siento por ti, de lo que significas para mí y de las ganas que tengo de seguir construyendo nuestra historia.`,

      `No sé qué nos espera más adelante, pero sí sé que quiero descubrirlo contigo. Quiero seguir sumando meses, experiencias, fotografías, canciones y recuerdos. Quiero seguir encontrando razones para enamorarme de ti, incluso en las cosas más pequeñas. Y si hoy me preguntaran si volvería a elegirte, no tendría que pensarlo dos veces: volverías a ser tú, una y mil veces.`,

      `Felices nueve meses, mi niño. Gracias por ser parte de mi vida y por hacer que esta historia sea tan nuestra. Te amo muchísimo. 💗`,

      `Con todo mi amor, siempre. 💜`,
    ],
  ];

  const totalChars = pages[currentPage].reduce(
    (total, paragraph) => total + paragraph.length,
    0
  );

  // Efecto de escritura
  useEffect(() => {
    if (!isOpen) return;

    setVisibleChars(0);

    let count = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const writeNextCharacter = () => {
      count += 1;
      setVisibleChars(count);

      if (count < totalChars) {
        timeout = setTimeout(writeNextCharacter, 12);
      }
    };

    timeout = setTimeout(writeNextCharacter, 12);

    return () => clearTimeout(timeout);
  }, [isOpen, currentPage, totalChars]);

  // Transición entre páginas
  const changePage = (nextPage: number) => {
    if (isTransitioning || nextPage < 0 || nextPage > 1) return;

    setIsTransitioning(true);

    setTimeout(() => {
      setCurrentPage(nextPage);
      setIsTransitioning(false);
    }, 420);
  };

  return (
    <section className="letter-section">
      {!isOpen ? (
        <div className="letter-intro">
          <p className="eyebrow">UNA ÚLTIMA SORPRESA</p>

          <h1>Hay algo que quiero que sepas...</h1>

          <p className="letter-description">
            Entre tantos momentos que hemos compartido, hay palabras que todavía quiero dedicarte. Esta vez, quiero que las leas despacito.
          </p>

          <button
            className="envelope-button"
            onClick={() => setIsOpen(true)}
          >
            <span className="envelope-icon">💌</span>
            <span>Abrir mi carta</span>
          </button>

          <p className="small-note">
            Con todo mi amor, para ti. 💜
          </p>
        </div>
      ) : (
        <div className="letter-book">
          <div
            className={`letter-paper ${
              isTransitioning ? "page-leaving" : "page-entering"
            }`}
            key={currentPage}
          >
            <p className="letter-eyebrow">
              PARA TI, MI AMOR
            </p>

            {currentPage === 0 && <h2>Mi niño 💗</h2>}

            <div className="letter-content">
              {(() => {
                let consumed = 0;

                return pages[currentPage].map((paragraph, index) => {
                  const start = consumed;
                  const end = start + paragraph.length;
                  consumed = end;

                  const textToShow = paragraph.slice(
                    0,
                    Math.max(0, visibleChars - start)
                  );

                  const isCurrentParagraph =
                    visibleChars >= start && visibleChars < end;

                  if (visibleChars < start) return null;

                  return (
                    <p
                      key={`${currentPage}-${index}`}
                      className={
                        currentPage === 1 && index === 7
                          ? "letter-signature"
                          : ""
                      }
                    >
                      {textToShow}
                      {isCurrentParagraph && (
                        <span className="typing-cursor">|</span>
                      )}
                    </p>
                  );
                });
              })()}
            </div>

            <p className="letter-page-number">
              — {currentPage + 1} de 2 —
            </p>
          </div>

          <div className="letter-navigation">
            <button
              className="letter-nav-button"
              onClick={() => changePage(currentPage - 1)}
              disabled={currentPage === 0 || isTransitioning}
            >
              ← Anterior
            </button>

            <span>
              Página {currentPage + 1} / 2
            </span>

            <button
              className="letter-nav-button"
              onClick={() => changePage(currentPage + 1)}
              disabled={currentPage === 1 || isTransitioning}
            >
              Siguiente →
            </button>
          </div>

          {currentPage === 1 && visibleChars >= totalChars && !isTransitioning && (
            <button
              className="letter-nav-button closing-letter-button"
              onClick={() => router.push("/cierre")}
            >
              Contemplar nuestro pequeño universo ✨
            </button>
          )}
        </div>
      )}
    </section>
  );
}
