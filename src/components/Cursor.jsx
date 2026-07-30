import { useEffect, useRef } from "react";
import { gsap } from "gsap";

// Custom trailing cursor. Follows the mouse with easing and adopts special
// states (`cursor-icons`, `cursor-disable`) driven by `data-cursor` attributes.
export default function Cursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    let locked = false;
    const cursor = cursorRef.current;
    const mouse = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };

    document.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    requestAnimationFrame(function follow() {
      if (!locked) {
        const speed = 6;
        pos.x += (mouse.x - pos.x) / speed;
        pos.y += (mouse.y - pos.y) / speed;
        gsap.to(cursor, { x: pos.x, y: pos.y, duration: 0.1 });
      }
      requestAnimationFrame(follow);
    });

    document.querySelectorAll("[data-cursor]").forEach((node) => {
      node.addEventListener("mouseover", (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        if (node.dataset.cursor === "icons") {
          cursor.classList.add("cursor-icons");
          gsap.to(cursor, { x: rect.left, y: rect.top, duration: 0.1 });
          cursor.style.setProperty("--cursorH", `${rect.height}px`);
          locked = true;
        }
        if (node.dataset.cursor === "disable") {
          cursor.classList.add("cursor-disable");
        }
      });
      node.addEventListener("mouseout", () => {
        cursor.classList.remove("cursor-disable", "cursor-icons");
        locked = false;
      });
    });
  }, []);

  return <div className="cursor-main" ref={cursorRef} />;
}
