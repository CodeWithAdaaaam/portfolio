import { gsap } from "gsap";
import { lenis } from "../components/Navbar";
import SplitText from "../lib/SplitText";

// Intro reveal: unlocks scrolling, fades the page to its dark background, and
// runs the staggered split-text animation on the landing headings.
export function initialFX() {
  document.body.style.overflowY = "auto";
  lenis && lenis.start();
  document.getElementsByTagName("main")[0].classList.add("main-active");
  gsap.to("body", { backgroundColor: "#0b080c", duration: 0.5, delay: 1 });

  const introTargets = [
    ".landing-info h3",
    ".landing-intro h2",
    ".landing-intro h1",
  ].flatMap((sel) => Array.from(document.querySelectorAll(sel)));

  const introSplit = new SplitText(introTargets, {
    type: "chars,lines",
    linesClass: "split-line",
  });
  gsap.fromTo(
    introSplit.chars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  const h2Config = { type: "chars,lines", linesClass: "split-h2" };

  const h2Info = new SplitText(".landing-h2-info", h2Config);
  gsap.fromTo(
    h2Info.chars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  gsap.fromTo(
    ".landing-info-h2",
    { opacity: 0, y: 30 },
    { opacity: 1, duration: 1.2, ease: "power1.inOut", y: 0, delay: 0.8 }
  );
  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    { opacity: 1, duration: 1.2, ease: "power1.inOut", delay: 0.1 }
  );

  const h2Info1 = new SplitText(".landing-h2-info-1", h2Config);
  const h2Line1 = new SplitText(".landing-h2-1", h2Config);
  const h2Line2 = new SplitText(".landing-h2-2", h2Config);

  loopTitles(h2Info, h2Info1);
  loopTitles(h2Line1, h2Line2);
}

// Infinite cross-fade loop swapping two split-text titles up and down.
function loopTitles(a, b) {
  gsap
    .timeline({ repeat: -1, repeatDelay: 1 })
    .fromTo(
      b.chars,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        duration: 1.2,
        ease: "power3.inOut",
        y: 0,
        stagger: 0.1,
        delay: 4,
      },
      0
    )
    .fromTo(
      a.chars,
      { y: 80 },
      { duration: 1.2, ease: "power3.inOut", y: 0, stagger: 0.1, delay: 9 },
      1
    )
    .fromTo(
      a.chars,
      { y: 0 },
      { y: -80, duration: 1.2, ease: "power3.inOut", stagger: 0.1, delay: 4 },
      0
    )
    .to(
      b.chars,
      { y: -80, duration: 1.2, ease: "power3.inOut", stagger: 0.1, delay: 9 },
      1
    );
}
