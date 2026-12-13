import "../styles/LivePreview.css";

// Project thumbnail. Uses a static, lazily-loaded image (fast, no third-party
// iframes). Falls back to a live iframe only when a project has no image.
export default function LivePreview({ pages, title, image, alt, className = "", width = 800, height = 500 }) {
  if (image) {
    return (
      <img
        className={className}
        src={image}
        alt={alt || `Aperçu du projet ${title}`}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
      />
    );
  }
  if (!pages || pages.length === 0) return null;
  return (
    <div className={`live-preview ${className}`}>
      <iframe
        src={pages[0]}
        title={title}
        loading="lazy"
        scrolling="no"
        tabIndex={-1}
        sandbox="allow-scripts allow-same-origin"
      />
    </div>
  );
}
