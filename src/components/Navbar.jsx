import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);

// Shared Lenis instance (a live binding). initialFX imports this to `.start()`
// smooth-scrolling once the intro is over.
export let lenis = null;

export function HoverLink({ text, cursor }) {
  return (
    <div className="hover-link" data-cursor={!cursor && "disable"}>
      <div className="hover-in">
        {text} <div>{text}</div>
      </div>
    </div>
  );
}

export default function Navbar() {
  useEffect(() => {
    lenis = new Lenis({
      duration: 1.7,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.7,
      touchMultiplier: 2,
      infinite: false,
    });
    lenis.stop();

    requestAnimationFrame(function raf(time) {
      lenis?.raf(time);
      requestAnimationFrame(raf);
    });

    document.querySelectorAll(".header ul a").forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          const href = e.currentTarget.getAttribute("data-href");
          if (href && lenis) {
            const target = document.querySelector(href);
            target && lenis.scrollTo(target, { offset: 0, duration: 1.5 });
          }
        }
      });
    });

    const onResize = () => lenis?.resize();
    window.addEventListener("resize", onResize);

    return () => lenis?.destroy();
  }, []);

  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          AE
        </a>
        <a
          href="mailto:ez.adam10@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          ez.adam10@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLink text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLink text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLink text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>
      <div className="landing-circle1" />
      <div className="landing-circle2" />
      <div className="nav-fade" />
    </>
  );
}
