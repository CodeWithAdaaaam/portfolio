// Site content / data — Adam Ezziyara.
// Sourced from the CV and the portfolio_v2 project.

const config = {
  developer: {
    name: "Adam",
    fullName: "Adam Ezziyara",
    title: "Full-Stack Developer",
    description:
      "Full-Stack Developer from Rabat, Morocco, building modern, intuitive web applications with React, Next.js, TypeScript and Tailwind CSS. Computer Systems Engineering graduate, passionate about turning ideas into polished products.",
  },
  social: {
    github: "CodeWithAdaaaam",
    email: "ez.adam10@gmail.com",
    location: "Rabat, Morocco",
  },
  about: {
    title: "About Me",
    description:
      "I am Adam Ezziyara, a Full-Stack Developer from Rabat, Morocco. A Computer Systems Engineering graduate from SupMTI Rabat, I specialize in building modern websites and applications with React, Next.js, TypeScript and Tailwind CSS — from cinematic front-ends to robust Express, Flask and PostgreSQL back-ends. I take projects from design to deployment, in full autonomy, and I love transforming ideas into concrete, performant products.",
  },
  experiences: [
    {
      position: "Full-Stack Developer",
      company: "Freelance",
      period: "2025 - Present",
      location: "Rabat, Morocco",
      description:
        "Building complete websites and web applications from design to deployment, managing each project end to end in full autonomy.",
      responsibilities: [
        "Developing modern web apps with Next.js, TypeScript, React and Tailwind CSS",
        "Applying user-centered design principles for intuitive interfaces",
        "Building and integrating APIs, auth and databases",
        "Autonomous project management, meeting client deadlines",
      ],
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    },
    {
      position: "Frontend Developer Intern",
      company: "Kavaa Global Services",
      period: "2025",
      location: "Rabat, Morocco",
      description:
        "Led the end-to-end frontend of CIRACbot, an intelligent banking chatbot, and built a multi-profile conversational application.",
      responsibilities: [
        "Designed and built the full frontend of the CIRACbot banking chatbot",
        "Developed a multi-profile app (User, Client, Agent) with Flask and Jinja2",
        "Integrated balance inquiry, credit simulation, card top-ups and dashboards",
        "Worked in a professional environment focused on banking and AI",
      ],
      technologies: ["Flask", "Jinja2", "Python", "HTML/CSS", "JavaScript"],
    },
    {
      position: "Stock Manager",
      company: "Deportivo.ma",
      period: "2023 - 2025",
      location: "Rabat, Morocco",
      description:
        "Managed stock and inventory operations, combining organization and rigor with a growing focus on digital tools and automation.",
      responsibilities: [
        "Managing inventory and stock operations end to end",
        "Coordinating with teams to keep data accurate and up to date",
        "Improving processes with digital tools",
      ],
      technologies: ["Inventory", "Organization", "Odoo", "MS Office"],
    },
    {
      position: "Bachelor's — Computer Systems Engineering",
      company: "SupMTI Rabat",
      period: "2026",
      location: "Rabat, Morocco",
      description:
        "Bachelor's Degree in Computer Systems Engineering, deepening software engineering, systems and web development fundamentals.",
      responsibilities: [
        "Software engineering and computer systems fundamentals",
        "Algorithms, data structures and databases",
        "Full-stack web development projects",
      ],
      technologies: ["Software Engineering", "Databases", "Web Development"],
    },
    {
      position: "Specialized Technician — Digital Development (Full Stack)",
      company: "OFPPT ISTA NTIC Hay Riad",
      period: "2023 - 2025",
      location: "Rabat, Morocco",
      description:
        "Specialized Technician diploma in Full-Stack Digital Development, with hands-on training across the modern web stack.",
      responsibilities: [
        "Frontend and backend web development",
        "Building and shipping real projects",
        "Version control, deployment and best practices",
      ],
      technologies: ["JavaScript", "React", "Node.js", "PHP", "MySQL"],
    },
  ],
  projects: [
    {
      id: 1,
      title: "Deportivo.ma",
      category: "E-commerce / Web App",
      technologies: "Magento 2, Hyvä, PHP, Tailwind CSS, Alpine.js",
      link: "https://deportivo.ma",
      previewPages: ["https://deportivo.ma"],
      description:
        "A complete redesign and rebuild of Deportivo.ma, a Moroccan sports retail store, on Magento 2 with the Hyvä front-end. Designed and developed solo, from A to Z, for a fast, lightweight and mobile-first shopping experience that makes the catalog easy to browse and convert.",
    },
    {
      id: 2,
      title: "POSTURE",
      category: "Full Stack / Web App",
      technologies: "Next.js, TypeScript, Express, Prisma, PostgreSQL, Tailwind CSS",
      image: "/images/posture.svg",
      link: "https://posture-life.com/",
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
      technologies: "Next.js", // TODO: complète la stack (TypeScript, Tailwind, DB, API...)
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
        "An intelligent banking chatbot built during my internship at Kavaa Global Services. A multi-profile conversational app (User, Client, Agent) featuring balance inquiry, credit simulation, card top-ups, dispute management and statistical dashboards.",
    },
  ],
  contact: {
    email: "ez.adam10@gmail.com",
    github: "https://github.com/CodeWithAdaaaam",
    linkedin: "https://www.linkedin.com/in/adam-ezziyara-7089092a7",
    instagram: "#", // TODO: replace with your Instagram profile URL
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