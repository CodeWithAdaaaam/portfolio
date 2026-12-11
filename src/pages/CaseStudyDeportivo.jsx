import { useEffect } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import "../styles/CaseStudy.css";

const WHATSAPP = "https://wa.me/212760530928";

// Facts read on deportivo.ma and pro.deportivo.ma in December 2026.
// Replace with the client's own results (orders, quote requests...) once Adam gives them.
const stats = [
  { value: "2", label: "boutiques en ligne : le site grand public et le portail PRO" },
  { value: "1 134", label: "produits au catalogue PRO, avec demande de devis en ligne" },
  { value: "48 h", label: "pour qu'un club ou une salle reçoive son devis" },
];

const features = [
  {
    icon: "phone",
    title: "Un site pensé pour le mobile",
    text: "Magento 2 avec le thème Hyvä : des pages légères, rapides à ouvrir pour les clients qui achètent depuis leur téléphone.",
  },
  {
    icon: "grid",
    title: "Un catalogue multimarque clair",
    text: "On cherche par sport ou par public, Homme, Femme et Enfant, parmi des marques comme Adidas, Nike, Under Armour ou Toorx.",
  },
  {
    icon: "pro",
    title: "Le portail Deportivo PRO",
    text: "Clubs, salles, écoles, hôtels et collectivités remplissent un panier « Mon devis » et l'envoient en une fois.",
  },
  {
    icon: "doc",
    title: "Devis et facture pro",
    text: "Réponse sous 48 heures, prix alignés sur la boutique en ligne et facture avec ICE.",
  },
  {
    icon: "truck",
    title: "Livraison partout au Maroc",
    text: "Un tarif simple, avec un tarif à part pour les articles lourds comme les machines de fitness, et une livraison en 2 à 5 jours.",
  },
  {
    icon: "store",
    title: "Retrait en boutique et paiement à la livraison",
    text: "Retrait gratuit au magasin d'Agdal, à Rabat, et paiement en espèces à la réception.",
  },
];

// Set `approved` to true once Deportivo has validated these exact words:
// the "pending validation" badge then disappears.
// Set `show` to true only once Adam has the client's quote (or wants a proposed one).
const quote = {
  show: false,
  approved: false,
  text: "",
  author: "",
  place: "Deportivo, Rabat",
};

const icons = {
  phone: (
    <>
      <rect x="6" y="2" width="12" height="20" rx="3" />
      <path d="M11 18h2" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
    </>
  ),
  pro: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="3" />
      <path d="M8 7V5h8v2M3 12h18" />
    </>
  ),
  doc: (
    <>
      <path d="M6 2h9l5 5v15H6z" />
      <path d="M15 2v5h5M9 13h7M9 17h5" />
    </>
  ),
  truck: (
    <>
      <path d="M2 6h12v10H2zM14 10h4l4 3v3h-8" />
      <circle cx="6" cy="18" r="2" />
      <circle cx="18" cy="18" r="2" />
    </>
  ),
  store: (
    <>
      <path d="M3 9l2-5h14l2 5M4 9v11h16V9M3 9h18" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
};

const items = [
  { name: "Tapis de course", note: "Cardio training", qty: 4 },
  { name: "Banc de musculation", note: "Bancs", qty: 6 },
  { name: "Table de ping-pong", note: "Jeux d'intérieur", qty: 2 },
];

function Phone() {
  return (
    <figure className="cs-phone-wrap">
      <div className="cs-phone" aria-label="Illustration du devis sur le portail PRO">
        <div className="cs-screen">
          <div className="cs-sbar">
            <span>9:41</span>
            <i />
            <span>5G</span>
          </div>
          <div className="cs-brand">
            <b>
              DEPORTIVO <em>PRO</em>
            </b>
            <small>Mon devis · Salle de sport</small>
          </div>
          {items.map((it) => (
            <div className="cs-slot cs-item" key={it.name}>
              <span className="n">
                {it.name}
                <small>{it.note}</small>
              </span>
              <span className="p">× {it.qty}</span>
            </div>
          ))}
          <div className="cs-send">Envoyer ma demande de devis</div>
          <div className="cs-toast">
            <b>Demande envoyée</b>
            Votre devis arrive sous 48 heures, facture avec ICE.
          </div>
        </div>
      </div>
      <figcaption>Illustration du devis sur le portail PRO</figcaption>
    </figure>
  );
}

export default function CaseStudyDeportivo() {
  // The home page locks body scroll for its own effects; this page scrolls normally.
  useEffect(() => {
    const prev = document.body.style.overflowY;
    document.body.style.overflowY = "auto";
    window.scrollTo(0, 0);
    return () => {
      document.body.style.overflowY = prev;
    };
  }, []);

  return (
    <div className="cs-page cs-dep">
      <SEO
        title="Cas client DEPORTIVO — Site e-commerce Magento Hyvä et portail B2B | AE Agency"
        description="Comment AE Agency a refait l'e-commerce de Deportivo, magasin de sport multimarque à Rabat : un site Magento 2 Hyvä pensé pour le mobile et un portail PRO de devis en ligne pour les clubs, salles et écoles."
        path="/cas-client/deportivo"
      />

      <header className="cs-hero">
        <div className="cs-wrap">
          <div className="cs-top">
            <Link to="/" className="back-button" data-cursor="disable">
              ← AE Agency
            </Link>
            <span className="cs-tag">Cas client</span>
          </div>
          <div className="cs-hero-grid">
            <div>
              <p className="cs-kicker">Deportivo · Magasin de sport multimarque, Rabat</p>
              <h1>
                Une boutique en ligne <span>et un portail PRO</span> pour Deportivo
              </h1>
              <p className="cs-lead">
                Deportivo vend du sport pour tous, de la paire de running à la salle de fitness
                complète. Nous avons refait son site e-commerce sur Magento 2 et Hyvä, et créé
                Deportivo PRO, où clubs, salles et écoles demandent leurs devis en ligne.
              </p>
              <div className="cs-btns">
                <a className="cs-btn cs-btn-main" href={WHATSAPP} data-cursor="disable">
                  Écrire sur WhatsApp →
                </a>
                <a
                  className="cs-btn"
                  href="https://deportivo.ma/"
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="disable"
                >
                  Voir le site →
                </a>
                <a
                  className="cs-btn"
                  href="https://pro.deportivo.ma/"
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="disable"
                >
                  Voir le portail PRO →
                </a>
              </div>
            </div>
            <Phone />
          </div>
        </div>
      </header>

      <section className="cs-stats" aria-label="En chiffres">
        <div className="cs-wrap">
          <div className="cs-stats-grid">
            {stats.map((s) => (
              <div className="cs-stat" key={s.value}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          <p className="cs-since">Relevé sur deportivo.ma et pro.deportivo.ma en décembre 2026.</p>
        </div>
      </section>

      <section className="cs-section">
        <div className="cs-wrap cs-two">
          <div>
            <p className="cs-label">Le défi</p>
            <h2>Deux clientèles, un seul magasin</h2>
            <p>
              Deportivo sert à la fois les particuliers qui achètent une paire de chaussures et
              les clubs, salles et hôtels qui équipent tout un espace. Ces deux clients n'achètent
              pas de la même façon.
            </p>
            <p className="cs-soft">
              Le magasin voulait un site rapide et fiable sur téléphone, un grand catalogue facile
              à parcourir, et une vraie porte d'entrée pour les professionnels, qui ont besoin
              d'un devis et d'une facture plutôt que d'un panier classique.
            </p>
          </div>
          <div>
            <p className="cs-label">Notre réponse</p>
            <h2>Une boutique grand public et un portail B2B, sur la même base</h2>
            <p>
              Nous avons reconstruit deportivo.ma sur Magento 2 avec un thème Hyvä sur mesure,
              aux couleurs jaune et noir de la marque. Sur la même base, nous avons lancé
              pro.deportivo.ma, un portail pensé pour les achats en volume et les demandes de
              devis.
            </p>
          </div>
        </div>
      </section>

      <section className="cs-section cs-features">
        <div className="cs-wrap">
          <p className="cs-label">Ce que font les deux sites</p>
          <h2>Du clic à la livraison, pour les particuliers comme pour les pros</h2>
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

      {quote.show && (
        <section className="cs-quote">
          <div className="cs-wrap">
            {!quote.approved && (
              <p className="cs-pending">Avis proposé, en attente de validation par Deportivo</p>
            )}
            <blockquote>« {quote.text} »</blockquote>
            <div className="cs-who">
              <i>D</i>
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
              Votre boutique pourrait être <span>la prochaine</span>
            </h2>
            <p>
              Magasin, marque ou distributeur : nous créons votre site e-commerce, et si vous
              vendez aussi aux professionnels, votre portail de devis en ligne. Écrivez-nous pour
              en parler.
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
              <b>ae-agency.vercel.app</b>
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
