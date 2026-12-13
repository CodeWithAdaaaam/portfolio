import config from "../../data/config";

export default function CareerSection() {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          How we <span>work</span>
          <br /> with you
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot" />
          </div>
          {config.process.map((item, i) => (
            <div className="career-info-box" key={i}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4 aria-level={3}>{item.step}</h4>
                  <h5 aria-level={4}>AE Agency</h5>
                </div>
                <h3>{item.tag}</h3>
              </div>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
