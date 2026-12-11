import { useEffect } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import "../styles/CaseStudy.css";

const WHATSAPP = "https://wa.me/212760530928";

// Figures given by the studio, counted since its opening in September 2026.
const stats = [
  { value: "600", label: "réservations faites en ligne par les clientes" },
  { value: "100", label: "clientes inscrites sur la plateforme" },
  { value: "80 %", label: "des places de chaque cours remplies en moyenne", bar: 80 },
];

const features = [
  {
    icon: "cal",
    title: "Réservation en ligne",
    text: "Les clientes voient le planning et réservent leur cours à toute heure, depuis leur téléphone.",
  },
  {
    icon: "pack",
    title: "Packs et crédits",
    text: "Chaque cliente suit ses séances restantes, et les crédits se décomptent tout seuls.",
  },
  {
    icon: "wait",
    title: "Annulation et liste d'attente",
    text: "Une cliente annule elle-même, et la place libérée revient à la liste d'attente.",
  },
  {
    icon: "user",
    title: "Espace cliente",
    text: "Planning personnel, crédits et QR code de présence, au même endroit.",
  },
  {
    icon: "bell",
    title: "Rappels email et WhatsApp",
    text: "Confirmation et rappel avant le cours, pour moins d'oublis.",
  },
  {
    icon: "chart",
    title: "Présences et remplissage",
    text: "L'équipe suit les présences, les absences et le taux de remplissage de chaque cours.",
  },
];

// Wording validated by Posture (Dec 2026). Set `approved` to false to hide it.
const quote = {
  approved: true,
  text: "On voulait que réserver chez nous soit aussi simple que le reste de l'expérience. Depuis l'ouverture, nos clientes réservent, annulent et suivent leurs crédits toutes seules, et nous, on se concentre sur les cours.",
  author: "L'équipe Posture",
  place: "Posture Haus, Harhoura",
};

const icons = {
  cal: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  pack: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="3" />
      <path d="M8 7V5h8v2M3 12h18" />
    </>
  ),
  wait: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
    </>
  ),
  bell: (
    <>
      <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" />
      <path d="M10 21h4" />
    </>
  ),
  chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
};

const slots = [
  { time: "08:00", name: "Reformer groupe", note: "6 places max", taken: 5 },
  { time: "10:30", name: "Fondamentaux", note: "Mat · respiration", taken: 3 },
  { time: "18:30", name: "Reformer groupe", note: "Complet", taken: 6 },
];

function Phone() {
  return (
    <figure className="cs-phone-wrap">
      <div className="cs-phone" role="img" aria-label="Illustration de l'écran de réservation">
        <div className="cs-screen">
          <div className="cs-sbar">
            <span>9:41</span>
            <i />
            <span>5G</span>
          </div>
          <div className="cs-brand">
            <b>POSTURE</b>
            <small>Planning de la semaine</small>
          </div>
          <div className="cs-days">
            {["Lun", "Mar", "Mer", "Jeu"].map((d) => (
              <div key={d} className={d === "Mar" ? "on" : ""}>
                {d}
              </div>
            ))}
          </div>
          {slots.map((s) => (
            <div className="cs-slot" key={s.time}>
              <span className="t">{s.time}</span>
              <span className="n">
                {s.name}
                <small>{s.note}</small>
                <span className="dots">
                  {Array.from({ length: 6 }, (_, i) => (
                    <u key={i} className={i < s.taken ? "" : "e"} />
                  ))}
                </span>
              </span>
              <span className={s.taken === 6 ? "p full" : "p"}>
                {s.taken === 6 ? "Liste d'attente" : "Réserver"}
              </span>
            </div>
          ))}
          <div className="cs-toast">
            <b>Réservation confirmée</b>
            Rappel envoyé sur WhatsApp avant le cours.
          </div>
        </div>
      </div>
      <figcaption>Illustration de l'écran de réservation</figcaption>
    </figure>
  );
}

export default function CaseStudyPosture() {
  // The home page locks body scroll for its own effects; this page scrolls
  // normally. The page is in French, so the document language follows.
  useEffect(() => {
    const prev = document.body.style.overflowY;
    const prevLang = document.documentElement.lang;
    document.body.style.overflowY = "auto";
    document.documentElement.lang = "fr";
    window.scrollTo(0, 0);
    return () => {
      document.body.style.overflowY = prev;
      document.documentElement.lang = prevLang;
    };
  }, []);

  return (
    <div className="cs-page">
      <SEO
        title="Plateforme de réservation pour studio de Pilates : cas client Posture | AE Agency"
        description="Comment AE Agency, agence web à Rabat, a créé la plateforme de réservation en ligne de Posture Haus, studio de Pilates à Harhoura : 600 réservations, 100 clientes et des cours remplis à 80 % depuis l'ouverture."
        path="/cas-client/posture"
      />

      <header className="cs-hero">
        <div className="cs-wrap">
          <nav className="cs-top" aria-label="Fil d'Ariane">
            <Link to="/" className="back-button" data-cursor="disable">
              ← AE Agency
            </Link>
            <ol className="cs-crumbs">
              <li>
                <Link to="/myworks">Projets</Link>
              </li>
              <li aria-current="page">Cas client Posture</li>
            </ol>
          </nav>
          <div className="cs-hero-grid">
            <div>
              <p className="cs-kicker">Cas client · Plateforme de réservation en ligne</p>
              <h1>
                <span>600 réservations</span> en ligne pour Posture, studio de Pilates à Rabat
              </h1>
              <p className="cs-lead">
                Posture Haus est un studio de Pilates haut de gamme face à l'océan, à Harhoura.
                Notre agence web a conçu sa plateforme de réservation avant l'ouverture, pour que
                ses clientes réservent seules et que l'équipe se consacre aux cours.
              </p>
              <div className="cs-btns">
                <a className="cs-btn cs-btn-main" href={WHATSAPP} data-cursor="disable">
                  Écrire sur WhatsApp →
                </a>
                <a
                  className="cs-btn"
                  href="https://posture-life.com/"
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="disable"
                >
                  Voir la plateforme →
                </a>
              </div>
            </div>
            <Phone />
          </div>
        </div>
      </header>

      <section className="cs-stats" aria-label="Résultats">
        <div className="cs-wrap">
          <div className="cs-stats-grid">
            {stats.map((s) => (
              <div className="cs-stat" key={s.value}>
                <b>{s.value}</b>
                <span>{s.label}</span>
                {s.bar && (
                  <div className="cs-fill">
                    <i style={{ width: `${s.bar}%` }} />
                  </div>
                )}
              </div>
            ))}
          </div>
          <h2 className="cs-sr">Résultats de la plateforme de réservation</h2>
          <p className="cs-since">Chiffres de Posture depuis son ouverture en septembre 2026.</p>
        </div>
      </section>

      <section className="cs-section">
        <div className="cs-wrap cs-two">
          <div>
            <p className="cs-label">Le défi</p>
            <h2>Ouvrir un studio de Pilates où chaque place compte</h2>
            <p>
              Chez Posture, les cours Reformer se font à six personnes au maximum. Une place vide
              ou une absence de dernière minute se voit tout de suite.
            </p>
            <p className="cs-soft">
              Le studio voulait, dès le premier jour, une réservation aussi soignée que
              l'expérience sur place : simple pour les clientes, à toute heure, et qui laisse
              l'équipe garder la main sur le planning, les packs et les présences sans tout gérer
              à la main.
            </p>
          </div>
          <div>
            <p className="cs-label">Notre réponse</p>
            <h2>Une plateforme de réservation sur mesure, livrée avant l'ouverture</h2>
            <p>
              Nous avons construit la plateforme de réservation et le site du studio en un seul
              outil, aux couleurs de Posture. Les clientes réservent depuis leur téléphone, et
              l'équipe pilote tout depuis son espace de gestion. Vous pouvez la voir en ligne sur{" "}
              <a href="https://posture-life.com/" target="_blank" rel="noopener">
                posture-life.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="cs-section cs-features">
        <div className="cs-wrap">
          <p className="cs-label">Fonctionnalités</p>
          <h2>Tout le parcours de la cliente, de la réservation au rappel WhatsApp</h2>
          <div className="cs-feat-grid">
            {features.map((f) => (
              <div className="cs-feat" key={f.title}>
                <div className="cs-ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {icons[f.icon]}
                  </svg>
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {quote.approved && (
      <section className="cs-quote">
        <div className="cs-wrap">
          <blockquote>« {quote.text} »</blockquote>
          <div className="cs-who">
            <i>P</i>
            <div>
              {quote.author}
              <small>{quote.place}</small>
            </div>
          </div>
        </div>
      </section>
      )}

      <section className="cs-section cs-cta">
        <div className="cs-wrap cs-cta-grid">
          <div>
            <h2>
              Une plateforme de réservation pour <span>votre studio</span> ?
            </h2>
            <p>
              Pilates, yoga, salle de sport, institut de beauté ou spa : AE Agency, agence web basée
              à Rabat, crée votre site et votre plateforme de réservation en ligne, à votre image,
              avec rappels WhatsApp et suivi de remplissage, partout au Maroc. Écrivez-nous pour en
              parler.
            </p>
            <div className="cs-btns">
              <a className="cs-btn cs-btn-main" href={WHATSAPP} data-cursor="disable">
                Écrire sur WhatsApp →
              </a>
              <Link to="/myworks" className="cs-btn" data-cursor="disable">
                Voir nos projets →
              </Link>
            </div>
          </div>
          <div className="cs-contact">
            <div>
              <small>WhatsApp</small>
              <b>+212 760 530 928</b>
            </div>
            <div>
              <small>Site</small>
              <b>
                <Link to="/">ae-agency.vercel.app</Link>
              </b>
            </div>
            <div>
              <small>Basés à</small>
              <b>Rabat, Maroc</b>
            </div>
          </div>
        </div>
      </section>

      <footer className="cs-footer">AE Agency · Agence web, Rabat</footer>
    </div>
  );
}
