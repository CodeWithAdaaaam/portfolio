import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "./SplitText";

gsap.registerPlugin(ScrollTrigger);

// Scroll-triggered reveal for every `.para` (word stagger) and `.title`
// (char stagger) on the page. Re-runs on ScrollTrigger refresh.
export function animateReveal() {
  ScrollTrigger.config({ ignoreMobileResize: true });
  if (window.innerWidth < 900) return;

  const paras = document.querySelectorAll(".para");
  const titles = document.querySelectorAll(".title");
  const start = window.innerWidth <= 1024 ? "top 60%" : "20% 60%";
  const toggleActions = "play pause resume reverse";

  paras.forEach((el) => {
    el.classList.add("visible");
    if (el.anim) {
      el.anim.progress(1).kill();
      el.split?.revert();
    }
    el.split = new SplitText(el, { type: "lines,words", linesClass: "split-line" });
    el.anim = gsap.fromTo(
      el.split.words,
      { autoAlpha: 0, y: 80 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: el.parentElement?.parentElement,
          toggleActions,
          start,
        },
        duration: 1,
        ease: "power3.out",
        y: 0,
        stagger: 0.02,
      }
    );
  });

  titles.forEach((el) => {
    if (el.anim) {
      el.anim.progress(1).kill();
      el.split?.revert();
    }
    el.split = new SplitText(el, { type: "chars,lines", linesClass: "split-line" });
    el.anim = gsap.fromTo(
      el.split.chars,
      { autoAlpha: 0, y: 80, rotate: 10 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: el.parentElement?.parentElement,
          toggleActions,
          start,
        },
        duration: 0.8,
        ease: "power2.inOut",
        y: 0,
        rotate: 0,
        stagger: 0.03,
      }
    );
  });

  ScrollTrigger.addEventListener("refresh", () => animateReveal());
}
