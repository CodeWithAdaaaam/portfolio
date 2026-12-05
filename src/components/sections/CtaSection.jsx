import { Link } from "react-router-dom";
import config from "../../data/config";

export default function CtaSection() {
  return (
    <div className="cta-section">
      <div className="cta-buttons">
        <Link to="/play" className="cta-btn cta-btn-play" data-cursor="disable">
          Play Chess →
        </Link>
        <a
          href={`mailto:${config.contact.email}`}
          className="cta-btn cta-btn-hire"
          data-cursor="disable"
        >
          Work With Us →
        </a>
      </div>
    </div>
  );
}
