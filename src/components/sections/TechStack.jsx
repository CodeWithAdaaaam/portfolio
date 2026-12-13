import techStack from "../../data/techStack";

export default function TechStack() {
  return (
    <div className="techstack-new">
      <div className="techstack-video-container">
        <video
          autoPlay
          loop
          muted
          preload="metadata"
          aria-hidden="true"
          playsInline
          className="techstack-video"
        >
          <source src="/video/video.webm" type="video/webm" />
          <track kind="captions" src="/video/captions.vtt" srcLang="en" label="English" />
        </video>
        <div className="techstack-overlay" />
      </div>
      <div className="techstack-content">
        <h2>Tech Stack</h2>
        <div className="techstack-pyramid">
          {techStack.map((row, i) => (
            <div className="techstack-row" key={i}>
              {row.map((item, j) => (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="techstack-item"
                  title={item.name}
                  data-cursor="disable"
                  key={j}
                >
                  <img src={item.icon} alt="" width="48" height="48" loading="lazy" />
                  <span>{item.name}</span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
