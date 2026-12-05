import { useEffect } from "react";
import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { TbFileText } from "react-icons/tb";
import { HoverLink } from "../Navbar";
import config from "../../data/config";

// Fixed social-icon rail with a subtle magnetic hover effect.
export default function SocialIcons() {
  useEffect(() => {
    document
      .getElementById("social")
      .querySelectorAll("span")
      .forEach((span) => {
        const anchor = span.querySelector("a");
        const rect = span.getBoundingClientRect();
        let targetX = rect.width / 2;
        let targetY = rect.height / 2;
        let x = 0;
        let y = 0;

        const animate = () => {
          x += (targetX - x) * 0.1;
          y += (targetY - y) * 0.1;
          anchor.style.setProperty("--siLeft", `${x}px`);
          anchor.style.setProperty("--siTop", `${y}px`);
          requestAnimationFrame(animate);
        };

        const onMove = (e) => {
          const localX = e.clientX - rect.left;
          const localY = e.clientY - rect.top;
          if (localX < 40 && localX > 10 && localY < 40 && localY > 5) {
            targetX = localX;
            targetY = localY;
          } else {
            targetX = rect.width / 2;
            targetY = rect.height / 2;
          }
        };

        document.addEventListener("mousemove", onMove);
        animate();
        return () => {
          span.removeEventListener("mousemove", onMove);
        };
      });
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        {config.contact.github && config.contact.github !== "#" && (
          <span>
            <a href={config.contact.github} target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
          </span>
        )}
        {config.contact.linkedin && config.contact.linkedin !== "#" && (
          <span>
            <a href={config.contact.linkedin} target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn />
            </a>
          </span>
        )}
        {config.contact.instagram && config.contact.instagram !== "#" && (
          <span>
            <a href={config.contact.instagram} target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
          </span>
        )}
      </div>
      <a className="resume-button" href={`mailto:${config.contact.email}`}>
        <HoverLink text="CONTACT US" />
        <span>
          <TbFileText />
        </span>
      </a>
    </div>
  );
}
