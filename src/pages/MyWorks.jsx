import { Link } from "react-router-dom";
import config from "../data/config";
import LivePreview from "../components/LivePreview";
import SEO from "../components/SEO";
import "../styles/MyWorks.css";

export default function MyWorks() {
  return (
    <main className="myworks-page">
      <SEO
        title="Our Projects — AE Agency | Web Development Agency"
        description="Selected web projects by AE Agency: POSTURE (luxury Pilates studio), Barber Co., Barber Plus and CIRACbot — built with React, Next.js, TypeScript, Node.js and Supabase."
        path="/myworks"
      />
      <div className="myworks-header">
        <Link to="/" className="back-button" data-cursor="disable">
          ← Back to Home
        </Link>
        <h1>
          All <span>Works</span>
        </h1>
        <p>A collection of all our projects and creations</p>
      </div>
      <div className="myworks-grid">
        {config.projects.map((project, i) => (
          <div className="myworks-card" data-cursor="disable" key={project.id}>
            <div className="myworks-card-number">0{i + 1}</div>
            <div className="myworks-card-image">
              <LivePreview
                pages={project.previewPages}
                image={project.image}
          width={project.imageWidth}
          height={project.imageHeight}
                alt={`Aperçu du projet ${project.title}`}
                title={project.title}
              />
            </div>
            <div className="myworks-card-info">
              <h3 aria-level={2}>{project.title}</h3>
              <p className="myworks-card-category">{project.category}</p>
              <p className="myworks-card-description">{project.description}</p>
              <p className="myworks-card-tech">{project.technologies}</p>
              {project.caseStudy && (
                <Link to={project.caseStudy} className="myworks-card-case" data-cursor="disable">
                  Lire le cas client →
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
