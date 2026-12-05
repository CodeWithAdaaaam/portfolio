import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import config from "../../data/config";

// Toggles the active/sibling state of a "what we do" card (touch devices only).
function toggleCard(card) {
  card.classList.toggle("what-content-active");
  card.classList.remove("what-sibling");
  if (card.parentElement) {
    Array.from(card.parentElement.children).forEach((sibling) => {
      if (sibling !== card) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}

export default function WhatIDo() {
  const cardsRef = useRef([]);
  const setCardRef = (el, i) => {
    cardsRef.current[i] = el;
  };

  useEffect(() => {
    if (ScrollTrigger.isTouch) {
      cardsRef.current.forEach((card) => {
        if (card) {
          card.classList.remove("what-noTouch");
          card.addEventListener("click", () => toggleCard(card));
        }
      });
    }
    return () => {
      cardsRef.current.forEach((card) => {
        if (card) card.removeEventListener("click", () => toggleCard(card));
      });
    };
  }, []);

  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            {" "}
            WE<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line x1="0" y1="0" x2="0" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="7,7" />
              <line x1="100%" y1="0" x2="100%" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="7,7" />
            </svg>
          </div>

          <div className="what-content what-noTouch" ref={(el) => setCardRef(el, 0)}>
            <div className="what-border1">
              <svg height="100%">
                <line x1="0" y1="0" x2="100%" y2="0" stroke="white" strokeWidth="2" strokeDasharray="6,6" />
                <line x1="0" y1="100%" x2="100%" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="6,6" />
              </svg>
            </div>
            <div className="what-corner" />
            <div className="what-content-in">
              <h3>{config.skills.develop.title}</h3>
              <h4>{config.skills.develop.description}</h4>
              <p>{config.skills.develop.details}</p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                {config.skills.develop.tools.map((tool, i) => (
                  <div className="what-tags" key={i}>
                    {tool}
                  </div>
                ))}
              </div>
              <div className="what-arrow" />
            </div>
          </div>

          <div className="what-content what-noTouch" ref={(el) => setCardRef(el, 1)}>
            <div className="what-border1">
              <svg height="100%">
                <line x1="0" y1="100%" x2="100%" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="6,6" />
              </svg>
            </div>
            <div className="what-corner" />
            <div className="what-content-in">
              <h3>{config.skills.design.title}</h3>
              <h4>{config.skills.design.description}</h4>
              <p>{config.skills.design.details}</p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                {config.skills.design.tools.map((tool, i) => (
                  <div className="what-tags" key={i}>
                    {tool}
                  </div>
                ))}
              </div>
              <div className="what-arrow" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
