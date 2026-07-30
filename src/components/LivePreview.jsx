import { useEffect, useRef, useState } from "react";
import "../styles/LivePreview.css";

// Live iframe preview of a deployed project. Shows the first page by default and
// cycles through `pages` every 5s while hovered. Falls back to a static image
// when no pages are provided (e.g. private projects). The iframe is scaled down
// and non-interactive so the surrounding link stays clickable.
export default function LivePreview({ pages, title, image, alt, className = "" }) {
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (hovering && pages && pages.length > 1) {
      timerRef.current = setInterval(
        () => setIndex((i) => (i + 1) % pages.length),
        5000
      );
    } else {
      setIndex(0);
    }
    return () => clearInterval(timerRef.current);
  }, [hovering, pages]);

  if (!pages || pages.length === 0) {
    return <img className={className} src={image} alt={alt || title} />;
  }

  return (
    <div
      className={`live-preview ${className}`}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <iframe
        src={pages[index]}
        title={title}
        loading="lazy"
        scrolling="no"
        tabIndex={-1}
        sandbox="allow-scripts allow-same-origin"
      />
    </div>
  );
}
