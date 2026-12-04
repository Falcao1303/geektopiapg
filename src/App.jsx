import { useEffect, useMemo, useState } from "react";

// Dados do evento atual: atualize aqui a cada nova edição.
const currentEvent = {
  name: "5ª edição",
  dateLabel: "22 e 23 de agosto de 2026",
  place: "Ponta Grossa - PR",
  time: "13h",
  start: new Date("2026-08-22T13:00:00-03:00").getTime(),
  end: new Date("2026-08-23T22:00:00-03:00").getTime(),
  banner: "/images/bannersitenovo.jpeg",
  bannerAfter: "/images/banner-pos-evento.jpg", // versão sem a data, usada após o evento
  ticketUrl: "https://uticket.com.br/evento/geektopia-5-edicao/01LQT68BH3OPMU",
};

const instagramUrl = "https://www.instagram.com/geektopia_pg/";

const editions = [
  {
    id: "edicao1",
    title: "1ª Edição (2023)",
    details: ["Público: 330 pessoas", "Local: Teatro CECI"],
    description:
      "Ingressos esgotados com artist alley, games, k-pop, cosplay e workshops.",
    photos: [
      "/images/geektopia1.JPG",
      "/images/geektopia2.JPG",
      "/images/geektopia3.JPG",
    ],
  },
  {
    id: "edicao2",
    title: "2ª Edição - Natal Otaku (2023)",
    details: ["Público: 317 pessoas", "Local: A Pizza Frita"],
    description:
      "Evento lotado com games, apresentação k-pop, desfile cosplay e lojas.",
    photos: ["/images/natal1.jpg", "/images/natal2.jpg"],
  },
  {
    id: "edicao3",
    title: "3ª Edição (2024)",
    details: ["Público: 2.500 pessoas", "Local: AABB"],
    description:
      "Primeiro evento dos Campos Gerais com dubladores nacionais e múltiplas atrações geek.",
    photos: [
      "/images/3edicao-1.jpg",
      "/images/3edicao2.jpg",
      "/images/3edicao3.jpg",
      "/images/3edicao4.jpg",
      "/images/3edicao6.jpg",
    ],
  },
  {
    id: "halloween",
    title: "Geektopia Halloween (2024)",
    details: ["Público: 317 pessoas", "Local: Billi's Burguer"],
    description:
      "Edição temática com card game, k-pop, cosplay e experiências especiais.",
    photos: ["/images/halloween.jpg", "/images/halloween2.jpg"],
  },
  {
    id: "edicao4",
    title: "4ª Edição (2025)",
    details: ["Público: 2.800 pessoas", "Local: Clube Verde - PG"],
    description:
      "A maior edição até agora, com convidadas especiais, competições e grande público.",
    photos: [
      "/images/4edicao/1.jpg",
      "/images/4edicao/2.jpg",
      "/images/4edicao/20250816_143932.jpg",
      "/images/4edicao/20250816_160635.jpg",
      "/images/4edicao/20250816_174657.jpg",
      "/images/4edicao/20250817_162606.jpg",
    ],
  },
  {
    id: "edicao5",
    title: "5ª Edição (2026)",
    details: [
      "Público: 2.000 pessoas",
      "Local: Clube Verde - PG",
      "Convidados: Fernanda Baronne e Manolo Rey",
      "Show: cantor The Kira Justice",
    ],
    description:
      "Concurso cosplay, concurso de Just Dance, rodas de conversa, lojinhas e artist alley.",
    photos: [
      "/images/5edicao/dsc00508.jpg",
      "/images/5edicao/dsc00670.jpg",
      "/images/5edicao/dsc02368.jpg",
      "/images/5edicao/dsc02452.jpg",
      "/images/5edicao/dsc08068.jpg",
      "/images/5edicao/dsc08374.jpg",
      "/images/5edicao/dsc08494.jpg",
      "/images/5edicao/dsc08710.jpg",
      "/images/5edicao/dsc09080.jpg",
      "/images/5edicao/dsc09805.jpg",
    ],
  },
];

const navItems = [
  ["home", "Início"],
  ["sobre", "Sobre"],
  ["edicoes", "Edições"],
  ["contato", "Contato"],
];

function getCountdown() {
  const now = Date.now();
  const distance = currentEvent.start - now;

  if (distance <= 0) {
    return { started: true, ended: now >= currentEvent.end, days: "00", hours: "00", minutes: "00", seconds: "00" };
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
  const [activeEdition, setActiveEdition] = useState(editions[editions.length - 1].id);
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
              ? `A ${currentEvent.name} aconteceu em ${currentEvent.dateLabel}. A próxima vem aí!`
              : `${currentEvent.dateLabel} | ${currentEvent.place} | ${currentEvent.time}`}
          </p>
          <h1>Uma experiência geek viva, colorida e inesquecível.</h1>
          <p className="subtitle">
            Cultura pop, cosplay, games, k-pop, comunidade e energia de evento grande em uma
            identidade visual renovada.
          </p>
          <div className="hero-actions">
            <a
              href={countdown.ended ? instagramUrl : currentEvent.ticketUrl}
              target="_blank"
              rel="noreferrer"
              className="btn primary"
            >
              {countdown.ended ? "Novidades no Instagram" : "Comprar ingressos"}
            </a>
            <button type="button" className="btn ghost" onClick={() => goTo("edicoes")}>
              Ver edições
            </button>
          </div>
        </section>

        <section className="hero-banner container">
          <img
            src={countdown.ended ? currentEvent.bannerAfter : currentEvent.banner}
            alt={`Banner da ${currentEvent.name} do Geektopia`}
          />
        </section>
      </header>

      <main>
        <section className="countdown container">
          {countdown.ended ? (
            <>
              <h2>Obrigado por viver a Geektopia!</h2>
              <p className="countdown-ended">
                A {currentEvent.name} foi incrível. Siga{" "}
                <a href={instagramUrl} target="_blank" rel="noreferrer">@geektopia_pg</a> para
                saber primeiro a data da próxima edição.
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
            <p>
              O Geektopia conecta pessoas apaixonadas por cultura pop em uma atmosfera criada por
              quem vive esse universo. Cada edição cresce em público, estrutura e impacto local.
            </p>
          </article>
          <article className="card">
            <h3>Organização</h3>
            <p>
              Conselho de Cultura POP de Ponta Grossa: projeto colaborativo que fortalece artistas,
              criadores, lojistas e a cena geek dos Campos Gerais.
            </p>
            <img src="/images/logo_ccpop.png" alt="Logo Conselho de Cultura POP" className="logo" />
          </article>
          <article className="card sponsors">
            <h3>Patrocínio</h3>
            <img src="/images/patrocinio.jpg" alt="Patrocinadores Geektopia" />
          </article>
        </section>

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
            <a href={instagramUrl} target="_blank" rel="noreferrer">
              Instagram Geektopia
            </a>
            <a href="https://www.instagram.com/ccpop.pg/" target="_blank" rel="noreferrer">
              Instagram CCPOP
            </a>
            <a href="https://www.tiktok.com/@ccpop.pg" target="_blank" rel="noreferrer">
              TikTok CCPOP
            </a>
            <a href="mailto:cocpopg.contato@gmail.com">cocpopg.contato@gmail.com</a>
          </div>
        </section>
      </main>

      <footer className="footer">Geektopia 2026 | Feito para a comunidade geek de PG.</footer>

      {activePhoto && (
        <button type="button" className="lightbox" onClick={() => setActivePhoto("")}>
          <img src={activePhoto} alt="Foto ampliada" />
        </button>
      )}
    </div>
  );
}
