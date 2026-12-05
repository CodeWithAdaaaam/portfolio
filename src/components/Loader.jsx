import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { useLoading } from "../context/LoadingProvider";

export default function Loader({ percent }) {
  const { setIsLoading } = useLoading();
  const [isComplete, setIsComplete] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isOut, setIsOut] = useState(false);

  if (percent >= 100) {
    setTimeout(() => {
      setIsComplete(true);
      setTimeout(() => {
        setIsReady(true);
      }, 1000);
    }, 600);
  }

  useEffect(() => {
    import("../effects/initialFX").then((mod) => {
      if (isReady) {
        setIsOut(true);
        setTimeout(() => {
          mod.initialFX && mod.initialFX();
          setIsLoading(false);
        }, 900);
      }
    });
  }, [isReady]);

  const handleMouseMove = (e) => {
    const { currentTarget } = e;
    const rect = currentTarget.getBoundingClientRect();
    currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <>
      <div className="loading-header">
        <a href="/#" className="loader-title" data-cursor="disable">
          AEAgency
        </a>
        <div className={`loaderGame ${isOut && "loader-out"}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(27)].map((_, i) => (
                <div className="loaderGame-line" key={i} />
              ))}
            </div>
            <div className="loaderGame-ball" />
          </div>
        </div>
      </div>

      <div className="loading-screen">
        <div className="loading-marquee">
          <Marquee>
            <span>{"  Web Development Agency  "}</span>{" "}
            <span>{"  Websites & Web Apps  "}</span>
            <span>{"  Web Development Agency  "}</span>{" "}
            <span>{"  Websites & Web Apps  "}</span>
          </Marquee>
        </div>

        <div
          className={`loading-wrap ${isOut && "loading-clicked"}`}
          onMouseMove={handleMouseMove}
        >
          <div className="loading-hover" />
          <div className={`loading-button ${isComplete && "loading-complete"}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading <span>{percent}%</span>
                </div>
              </div>
              <div className="loading-box" />
            </div>
            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
