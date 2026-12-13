import { useEffect } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MdArrowOutward } from "react-icons/md";
import config from "../../data/config";
import LivePreview from "../LivePreview";

gsap.registerPlugin(ScrollTrigger);

// A single project thumbnail showing a live preview of the deployed site
// (falls back to a static image for projects without a public URL).
function WorkImage({ project }) {
  return (
    <div className="work-image">
      <a
        className="work-image-in"
        href={project.link || undefined}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="disable"
      >
        {project.link && (
          <div className="work-link">
            <MdArrowOutward />
          </div>
        )}
        <LivePreview
          pages={project.previewPages}
          image={project.image}
          width={project.imageWidth}
          height={project.imageHeight}
          alt={`Aperçu du projet ${project.title}`}
          title={project.title}
          className="work-preview"
        />
      </a>
    </div>
  );
}

export default function WorkSection() {
  useEffect(() => {
    if (window.innerWidth <= 768) return;

    let scrollDistance = 0;
    (function computeDistance() {
      const boxes = document.getElementsByClassName("work-box");
      if (boxes.length === 0) return;
      const containerLeft = document
        .querySelector(".work-container")
        .getBoundingClientRect().left;
      const firstRect = boxes[0].getBoundingClientRect();
      const parentWidth = boxes[0].parentElement.getBoundingClientRect().width;
      const padding = parseInt(window.getComputedStyle(boxes[0]).padding) / 2;
      scrollDistance =
        firstRect.width * boxes.length - (containerLeft + parentWidth) + padding;
    })();

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${scrollDistance}`,
        scrub: 1,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        id: "work",
        invalidateOnRefresh: true,
      },
    });
    timeline.to(".work-flex", { x: -scrollDistance, ease: "none" });
    ScrollTrigger.refresh();

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          Our <span>Work</span>
        </h2>
        <div className="work-flex">
          {config.projects.slice(0, 5).map((project, i) => (
            <div className="work-box" key={project.id}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{i + 1}</h3>
                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.technologies}</p>
              </div>
              <WorkImage project={project} />
            </div>
          ))}
          <div className="work-box work-box-cta">
            <div className="see-all-works">
              <h3>Want to see more?</h3>
              <p>Explore all of our projects and creations</p>
              <Link to="/myworks" className="see-all-btn" data-cursor="disable">
                See All Works →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
