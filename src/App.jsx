import { useEffect, useMemo, useState } from "react";

// Todo o conteúdo editável fica em src/content/site.json (editado pelo Pages CMS).
import site from "./content/site.json";

// Datas vêm como "2026-08-22T13:00" e são interpretadas no horário de Brasília.
function parseDate(value) {
  if (!value) return NaN;
  const hasTime = value.includes("T");
  const hasOffset = /([+-]\d{2}:?\d{2}|Z)$/.test(value);
  const normalized = hasTime ? value : `${value}T00:00`;
  return new Date(hasOffset ? normalized : `${normalized}:00-03:00`).getTime();
}

const event = site.evento;
const texts = site.textos;
const contact = site.contato;
const eventStart = parseDate(event.inicio);
const eventEnd = parseDate(event.fim) || eventStart;

const editions = (site.edicoes ?? []).map((item, index) => ({
  id: `edicao-${index}`,
  title: item.titulo,
  description: item.descricao,
  details: [
    item.publico && `Público: ${item.publico}`,
    item.local && `Local: ${item.local}`,
    ...(item.destaques ?? []),
  ].filter(Boolean),
  photos: item.fotos ?? [],
}));

const navItems = [
  ["home", "Início"],
  ["sobre", "Sobre"],
  ["edicoes", "Edições"],
  ["contato", "Contato"],
];

function getCountdown() {
  const now = Date.now();
  const distance = eventStart - now;

  if (distance <= 0) {
    return { started: true, ended: now >= eventEnd, days: "00", hours: "00", minutes: "00", seconds: "00" };
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  return {
    started: false,
    ended: false,
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
}

export default function App() {
  const [countdown, setCountdown] = useState(getCountdown);
  const [activeEdition, setActiveEdition] = useState(editions.at(-1)?.id);
  const [activePhoto, setActivePhoto] = useState("");

  useEffect(() => {
    const timer = setInterval(() => setCountdown(getCountdown()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setActivePhoto("");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const edition = useMemo(
    () => editions.find((item) => item.id === activeEdition) ?? editions[0],
    [activeEdition]
  );

  const goTo = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="app-shell">
      <header className="hero-bg" id="home">
        <div className="aurora a1" />
        <div className="aurora a2" />
        <div className="aurora a3" />

        <nav className="top-nav">
          <div className="brand">GEEKTOPIA</div>
          <div className="nav-links">
            {navItems.map(([id, label]) => (
              <button key={id} type="button" onClick={() => goTo(id)}>
                {label}
              </button>
            ))}
          </div>
        </nav>

        <section className="hero-content container">
          <p className="tag">
            {countdown.ended
              ? `A ${event.nome} aconteceu em ${event.dataTexto}. A próxima vem aí!`
              : [event.dataTexto, event.cidade, event.horario].filter(Boolean).join(" | ")}
          </p>
          <h1>{texts.titulo}</h1>
          <p className="subtitle">{texts.subtitulo}</p>
          <div className="hero-actions">
            <a
              href={countdown.ended || !event.linkIngresso ? contact.instagram : event.linkIngresso}
              target="_blank"
              rel="noreferrer"
              className="btn primary"
            >
              {countdown.ended || !event.linkIngresso ? "Novidades no Instagram" : "Comprar ingressos"}
            </a>
            <button type="button" className="btn ghost" onClick={() => goTo("edicoes")}>
              Ver edições
            </button>
          </div>
        </section>

        <section className="hero-banner container">
          <img
            src={countdown.ended && event.bannerPosEvento ? event.bannerPosEvento : event.banner}
            alt={`Banner da ${event.nome} do Geektopia`}
          />
        </section>
      </header>

      <main>
        <section className="countdown container">
          {countdown.ended ? (
            <>
              <h2>Obrigado por viver a Geektopia!</h2>
              <p className="countdown-ended">
                A {event.nome} foi incrível. {texts.posEvento}{" "}
                <a href={contact.instagram} target="_blank" rel="noreferrer">Ver Instagram</a>
              </p>
            </>
          ) : countdown.started ? (
            <>
              <h2>É hoje!</h2>
              <p className="countdown-ended">A Geektopia está acontecendo agora. Vem com a gente!</p>
            </>
          ) : (
            <>
            <h2>Contagem regressiva</h2>
            <div className="clock-grid">
              <div><strong>{countdown.days}</strong><span>Dias</span></div>
              <div><strong>{countdown.hours}</strong><span>Horas</span></div>
              <div><strong>{countdown.minutes}</strong><span>Min</span></div>
              <div><strong>{countdown.seconds}</strong><span>Seg</span></div>
            </div>
            </>
          )}
        </section>

        <section className="about container" id="sobre">
          <article className="card glow">
            <h3>O evento</h3>
            <p>{texts.sobreEvento}</p>
          </article>
          <article className="card">
            <h3>Organização</h3>
            <p>{texts.sobreOrganizacao}</p>
            <img src="/images/logo_ccpop.png" alt="Logo Conselho de Cultura POP" className="logo" />
          </article>
          <article className="card sponsors">
            <h3>Patrocínio</h3>
            <img src={site.patrocinio} alt="Patrocinadores Geektopia" />
          </article>
        </section>

        {edition && (
        <section className="editions container" id="edicoes">
          <h2>Edições anteriores</h2>
          <div className="edition-tabs">
            {editions.map((item) => (
              <button
                key={item.id}
                type="button"
                className={item.id === edition.id ? "is-active" : ""}
                onClick={() => setActiveEdition(item.id)}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div className="edition-panel">
            <div className="edition-copy">
              <h3>{edition.title}</h3>
              <p>{edition.description}</p>
              <ul>
                {edition.details.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            <div className="edition-gallery">
              {edition.photos.map((photo, index) => (
                <button
                  key={photo}
                  type="button"
                  onClick={() => setActivePhoto(photo)}
                  aria-label={`Ampliar foto ${index + 1} de ${edition.title}`}
                >
                  <img src={photo} alt={`${edition.title} - foto ${index + 1}`} loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        </section>
        )}

        <section className="contact container" id="contato">
          <div className="card">
            <h2>Contato</h2>
            <p>Tem proposta, parceria ou dúvida? Fala com o time.</p>
            <form action="https://formspree.io/f/xvoevzyr" method="POST">
              <label>
                Nome
                <input type="text" name="name" required />
              </label>
              <label>
                Email
                <input type="email" name="_replyto" required />
              </label>
              <label>
                Mensagem
                <textarea name="message" rows="4" required />
              </label>
              <button type="submit" className="btn primary">Enviar</button>
            </form>
          </div>

          <div className="card social">
            <h3>Redes</h3>
            {(contact.redes ?? []).map((rede) => (
              <a key={rede.link} href={rede.link} target="_blank" rel="noreferrer">
                {rede.nome}
              </a>
            ))}
            {contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
          </div>
        </section>
      </main>

      <footer className="footer">{texts.rodape}</footer>

      {activePhoto && (
        <button type="button" className="lightbox" onClick={() => setActivePhoto("")}>
          <img src={activePhoto} alt="Foto ampliada" />
        </button>
      )}
    </div>
  );
}
