import config from "../../data/config";

// Hero / landing area. `children` is the slot where the 3D character canvas is
// injected on desktop.
export default function LandingSection({ children }) {
  const nameParts = config.developer.fullName.split(" ");
  const firstName = nameParts[0] || config.developer.name;
  const lastName = nameParts.slice(1).join(" ") || "";

  return (
    <div className="landing-section" id="landingDiv">
      <div className="landing-container">
        <div className="landing-intro">
          <h2>Hello! We're</h2>
          <h1>
            {firstName.toUpperCase()} <br />
            {lastName && <span>{lastName.toUpperCase()}</span>}
          </h1>
        </div>
        <div className="mobile-hero">
          <div className="mobile-hero-glow">
            <img src="/images/logo-ae.png" alt="AE Agency logo" width="500" height="500" fetchPriority="high" />
          </div>
        </div>
        <div className="landing-info">
          <h3 aria-level={2}>A</h3>
          <h2 className="landing-info-h2">
            <div className="landing-h2-1">Web Development Agency</div>
          </h2>
          <h2>
            <div className="landing-h2-info">Websites &amp; Web Apps</div>
          </h2>
        </div>
      </div>
      {children}
    </div>
  );
}
