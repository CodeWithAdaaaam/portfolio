import { useEffect } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import "../styles/CaseStudy.css";

const WHATSAPP = "https://wa.me/212760530928";
const SITE = "https://ae-agency.vercel.app";
const PAGE_URL = SITE + "/cas-client/deportivo";
const PAGE_TITLE = "Création site e-commerce au Maroc : cas Deportivo | AE Agency";
const PAGE_DESC =
  "Site e-commerce Magento 2 Hyvä et portail B2B de devis pour Deportivo, magasin de sport à Rabat. Le cas client complet par AE Agency, agence web à Rabat.";
const OG_IMAGE = SITE + "/cas-client/deportivo-og.jpg";

// Structured data for this page: case study (Article), breadcrumb, and the two
// sites built, attributed to the agency Organization declared in index.html.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": PAGE_URL + "#article",
      headline: "Un site e-commerce Magento et un portail B2B pour Deportivo",
      description: PAGE_DESC,
      inLanguage: "fr-MA",
      url: PAGE_URL,
      mainEntityOfPage: PAGE_URL,
      image: [OG_IMAGE, SITE + "/cas-client/deportivo-pro-desktop.webp"],
      datePublished: "2026-12-11",
      dateModified: "2026-12-11",
      author: { "@id": SITE + "/#aeagency" },
      publisher: { "@id": SITE + "/#aeagency" },
      about: [
        { "@type": "Thing", name: "Création de site e-commerce" },
        { "@type": "Thing", name: "Magento 2" },
        { "@type": "Thing", name: "Portail B2B" },
      ],
      mentions: [
        { "@type": "WebSite", name: "Deportivo", url: "https://deportivo.ma/" },
        { "@type": "WebSite", name: "Deportivo PRO", url: "https://pro.deportivo.ma/" },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": PAGE_URL + "#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "AE Agency", item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: "Projets", item: SITE + "/myworks" },
        { "@type": "ListItem", position: 3, name: "Cas client Deportivo", item: PAGE_URL },
      ],
    },
  ],
};

// Page-only <head> additions the shared SEO component doesn't cover.
// Everything is restored on leave so other routes keep the site defaults.
function useCaseStudyHead() {
  useEffect(() => {
    const head = document.head;
    const prevLang = document.documentElement.lang;
    document.documentElement.lang = "fr";
    const touched = [];
    const setMeta = (key, attr, value) => {
      let el = head.querySelector(`meta[${attr}="${key}"]`);
      const created = !el;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        head.appendChild(el);
      }
      touched.push({ el, created, prev: el.getAttribute("content") });
      el.setAttribute("content", value);
    };
    setMeta("og:type", "property", "article");
    setMeta("og:locale", "property", "fr_FR");
    setMeta("og:image", "property", OG_IMAGE);
    setMeta("og:image:width", "property", "1200");
    setMeta("og:image:height", "property", "630");
    setMeta("og:image:alt", "property", "Le site e-commerce deportivo.ma réalisé par AE Agency");
    setMeta("twitter:image", "name", OG_IMAGE);
    setMeta(
      "keywords",
      "name",
      "création site e-commerce Maroc, site e-commerce Magento, Magento 2 Hyvä, portail B2B, devis en ligne, agence web Rabat, agence e-commerce Maroc, Deportivo"
    );
    // The dedicated HTML entry already ships this JSON-LD on a direct visit.
    let script = document.getElementById("ld-deportivo");
    const ownScript = !script;
    if (ownScript) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "ld-deportivo";
      script.textContent = JSON.stringify(jsonLd);
      head.appendChild(script);
    }
    return () => {
      document.documentElement.lang = prevLang;
      touched.reverse().forEach(({ el, created, prev }) => {
        if (created) el.remove();
        else if (prev !== null) el.setAttribute("content", prev);
      });
      if (ownScript) script.remove();
    };
  }, []);
}

// Facts read on deportivo.ma and pro.deportivo.ma in December 2026.
// Replace with the client's own results (orders, quote requests...) once Adam gives them.
const stats = [
  { value: "2", label: "boutiques en ligne : le site grand public et le portail PRO" },
  { value: "1 134", label: "produits au catalogue PRO, avec demande de devis en ligne" },
  { value: "10", label: "familles de produits pour les pros, du cardio aux sols sportifs" },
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
    title: "Un seul devis, une facture avec ICE",
    text: "Toute la liste part en une seule demande de devis, avec une facture ICE. Les pages « Équiper un espace » guident ceux qui partent d'un projet.",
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
  show: true,
  approved: true,
  text: "Avec le nouveau site, nos clients commandent facilement depuis leur téléphone, et les clubs et salles nous envoient toute leur liste en une seule demande de devis sur Deportivo PRO. AE Agency a compris nos deux clientèles.",
  author: "L'équipe Deportivo",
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

function Phone() {
  return (
    <figure className="cs-phone-wrap">
      <div className="cs-phone">
        <div className="cs-screen cs-shot">
          <img
            src="/cas-client/deportivo-mobile.webp"
            alt="Site e-commerce deportivo.ma sur téléphone, réalisé sur Magento 2 et Hyvä par AE Agency"
            width="485"
            height="992"
          />
        </div>
      </div>
      <figcaption>Capture réelle de deportivo.ma sur téléphone, décembre 2026</figcaption>
    </figure>
  );
}

const shots = [
  {
    src: "/cas-client/deportivo-desktop.webp",
    url: "deportivo.ma",
    alt: "Page d'accueil du site e-commerce deportivo.ma sur ordinateur, magasin de sport à Rabat",
    caption: "La boutique grand public",
  },
  {
    src: "/cas-client/deportivo-pro-desktop.webp",
    url: "pro.deportivo.ma",
    alt: "Portail B2B Deportivo PRO sur ordinateur, avec demande de devis en ligne pour clubs et salles",
    caption: "Le portail PRO pour les clubs, salles et écoles",
  },
];

export default function CaseStudyDeportivo() {
  useCaseStudyHead();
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
        title={PAGE_TITLE}
        description={PAGE_DESC}
        path="/cas-client/deportivo"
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
              <li aria-current="page">Cas client Deportivo</li>
            </ol>
          </nav>
          <div className="cs-hero-grid">
            <div>
              <p className="cs-kicker">Création de site e-commerce · Deportivo, Rabat</p>
              <h1>
                Un site e-commerce Magento <span>et un portail B2B</span> pour Deportivo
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
            <h2>Un site e-commerce Magento 2 Hyvä et un portail B2B, sur la même base</h2>
            <p>
              Nous avons reconstruit deportivo.ma sur Magento 2 avec un thème Hyvä sur mesure,
              aux couleurs jaune et noir de la marque. Sur la même base, nous avons lancé
              pro.deportivo.ma, un portail pensé pour les achats en volume et les demandes de
              devis.
            </p>
          </div>
        </div>
      </section>

      <section className="cs-section cs-shots-sec">
        <div className="cs-wrap">
          <p className="cs-label">Les sites en ligne</p>
          <h2>Le site e-commerce et le portail B2B, en ligne aujourd'hui</h2>
          <div className="cs-shots">
            {shots.map((sh) => (
              <figure className="cs-browser" key={sh.url}>
                <div className="cs-bar">
                  <i />
                  <i />
                  <i />
                  <span>{sh.url}</span>
                </div>
                <img src={sh.src} alt={sh.alt} width="1374" height="868" loading="lazy" />
                <figcaption>{sh.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="cs-since">Captures réelles prises sur les deux sites en décembre 2026.</p>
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

      <nav className="cs-section cs-more" aria-label="Autres réalisations">
        <div className="cs-wrap">
          <p className="cs-label">Autres réalisations</p>
          <h2>Découvrez nos autres projets web</h2>
          <div className="cs-more-grid">
            <Link to="/cas-client/posture" className="cs-feat cs-more-card" data-cursor="disable">
              <h3>Cas client Posture</h3>
              <p>La plateforme de réservation en ligne d'un studio de Pilates à Rabat.</p>
              <span>Lire le cas client →</span>
            </Link>
            <Link to="/myworks" className="cs-feat cs-more-card" data-cursor="disable">
              <h3>Tous nos projets</h3>
              <p>Sites vitrines, sites e-commerce et applications web réalisés par AE Agency.</p>
              <span>Voir les réalisations →</span>
            </Link>
            <Link to="/" className="cs-feat cs-more-card" data-cursor="disable">
              <h3>AE Agency, agence web à Rabat</h3>
              <p>Création de sites web et e-commerce au Maroc, de la maquette à la mise en ligne.</p>
              <span>Découvrir l'agence →</span>
            </Link>
          </div>
        </div>
      </nav>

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
