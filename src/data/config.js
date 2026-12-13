// Site content / data — AE Agency.

// Site content / data — AE Agency.

const config = {
  developer: {
    name: "AE",
    fullName: "AE Agency",
    title: "Web Development Agency",
    description:
      "AE Agency is a web development studio based in Rabat, Morocco. We design and build modern, fast and intuitive websites and web applications with React, Next.js, TypeScript and Tailwind CSS.",
  },
  social: {
    email: "ez.adam10@gmail.com",
    location: "Rabat, Morocco",
  },
  about: {
    title: "About Us",
    description:
      "AE Agency is a web development studio based in Rabat, Morocco. We build modern websites and applications with React, Next.js, TypeScript and Tailwind CSS — from cinematic front-ends to robust Express, Flask and PostgreSQL back-ends, as well as high-performance Magento storefronts. We take every project from design to deployment, end to end, and turn ideas into concrete, performant products for clients in Morocco and worldwide.",
  },
  process: [
    {
      step: "Discovery",
      tag: "01",
      description:
        "We start by understanding your business, your audience and your goals, then define the scope, the features and the technical approach together.",
    },
    {
      step: "Design",
      tag: "02",
      description:
        "User-centered interfaces and a distinctive visual identity, prototyped and validated with you before a single line of production code is written.",
    },
    {
      step: "Development",
      tag: "03",
      description:
        "Clean, performant and responsive builds with Next.js, React, TypeScript and Node.js — with APIs, authentication and databases integrated end to end.",
    },
    {
      step: "Launch & Support",
      tag: "04",
      description:
        "Deployment, performance and SEO tuning, then ongoing maintenance and evolutions so your product keeps growing after go-live.",
    },
  ],
  projects: [
    {
      id: 1,
      title: "Deportivo.ma",
      category: "E-commerce / Web App",
      technologies: "Magento 2, Hyvä, PHP, Tailwind CSS, Alpine.js",
      image: "/cas-client/deportivo-desktop.webp",
      imageWidth: 1374,
      imageHeight: 868,
      link: "https://deportivo.ma",
      caseStudy: "/cas-client/deportivo",
      previewPages: ["https://deportivo.ma"],
      description:
        "A complete redesign and rebuild of Deportivo.ma, a Moroccan sports retail store, on Magento 2 with the Hyvä front-end. Designed and developed end to end for a fast, lightweight and mobile-first shopping experience that makes the catalog easy to browse and convert.",
    },
    {
      id: 2,
      title: "POSTURE",
      category: "Full Stack / Web App",
      technologies: "Next.js, TypeScript, Express, Prisma, PostgreSQL, Tailwind CSS",
      image: "/images/posture.svg",
      link: "https://posture-life.com/",
      caseStudy: "/cas-client/posture",
      previewPages: [
        "https://posture-life.com/",
        "https://posture-life.com/studio",
        "https://posture-life.com/coaches",
        "https://posture-life.com/membership",
        "https://posture-life.com/journal",
      ],
      description:
        "A landing page for a luxury Pilates studio in Harhoura, Rabat, with an exclusive 'Founding Members' waitlist and a multi-step wellness quiz that qualifies leads before opening. Next.js front-end with a separate Express + Prisma API, JWT + Google OAuth auth, and bilingual (FR/EN) content.",
    },
    {
      id: 3,
      title: "KinaDB",
      category: "Data / Web App",
      technologies: "Next.js",
      image: "/images/kinadb.svg",
      link: "https://kinadb.com",
      previewPages: ["https://kinadb.com"],
      description:
        "A searchable kinase structure and drug database: 8,626 structures covering 293 human and mouse kinases and 85 kinase-inhibitor drugs, sourced from PDB, UniProt and KLIFS. Features structure browsing, an Active / Inactive activation-state classification powered by a geometry-based model, a kinome family tree, AlphaFold models and downloadable data through an API.",
    },
    {
      id: 4,
      title: "Barber Co.",
      category: "Full Stack / Web App",
      technologies: "Next.js, TypeScript, Supabase, Calendly, Tailwind CSS, shadcn/ui",
      image: "/images/barber-co.svg",
      link: "https://barber-coo.vercel.app/",
      previewPages: [
        "https://barber-coo.vercel.app/",
        "https://barber-coo.vercel.app/services",
        "https://barber-coo.vercel.app/galerie",
        "https://barber-coo.vercel.app/booking",
        "https://barber-coo.vercel.app/contact",
      ],
      description:
        "A premium men's barbershop site in Rabat — signature services, client reviews and online booking through an integrated Calendly flow, with content managed in Supabase. A bold black-and-gold identity built to convert visitors into booked appointments.",
    },
    {
      id: 5,
      title: "Barber Plus",
      category: "Full Stack / Web App",
      technologies: "Next.js, TypeScript, Supabase, Calendly, Tailwind CSS",
      image: "/images/barber-plus.svg",
      link: "https://barberplus-bay.vercel.app/",
      previewPages: [
        "https://barberplus-bay.vercel.app/#/",
        "https://barberplus-bay.vercel.app/#/services",
        "https://barberplus-bay.vercel.app/#/galerie",
        "https://barberplus-bay.vercel.app/#/booking",
        "https://barberplus-bay.vercel.app/#/contact",
      ],
      description:
        "A men's barbershop in Hay Riad, Rabat, with a full service menu, transparent pricing and online booking. Services and prices are driven from a single Supabase source, so the menu and pricing always stay in sync.",
    },
    {
      id: 6,
      title: "CIRACbot",
      category: "AI / Chatbot",
      technologies: "Python, Flask, Jinja2, JavaScript",
      image: "/images/ciracbot.svg",
      description:
        "An intelligent banking chatbot built for the banking sector. A multi-profile conversational app (User, Client, Agent) featuring balance inquiry, credit simulation, card top-ups, dispute management and statistical dashboards.",
    },
  ],
  contact: {
    email: "ez.adam10@gmail.com",
    github: "#",
    linkedin: "#",
    instagram: "#",
  },
  skills: {
    develop: {
      title: "FRONTEND",
      description: "Modern, interactive web interfaces",
      details:
        "Responsive, performant UIs with React, Next.js and TypeScript, styled with Tailwind CSS and Framer Motion. Magento storefronts built with Hyvä.",
      tools: [
        "React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "JavaScript", "Hyvä",
      ],
    },
    design: {
      title: "BACKEND",
      description: "APIs, databases & server logic",
      details:
        "REST APIs, auth and data layers with Python (Flask), Node.js/Express, PostgreSQL and Prisma, shipped with Docker. E-commerce back-ends on Magento 2 (PHP).",
      tools: [
        "Python", "Flask", "Node.js", "Express", "PostgreSQL", "Docker", "PHP", "Magento 2",
      ],
    },
  },
};

export default config;