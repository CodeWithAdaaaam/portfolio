import techStack from "../../data/techStack";

export default function TechStack() {
  return (
    <div className="techstack-new">
      <div className="techstack-video-container">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="techstack-video"
        >
          <source src="/video/video.webm" type="video/webm" />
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
                  <img src={item.icon} alt={item.name} />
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
