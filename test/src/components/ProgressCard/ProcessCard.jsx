import "./ProgressCard.scss";

function ProgressCard() {
  return (
    <div className="progress-card">
      <h3>Profile Progress</h3>

      <h2>10% Complete</h2>

      <div className="progress-bar">
        <div className="progress-fill"></div>
      </div>

      <p>Estimated Time: 2-3 Minutes</p>
    </div>
  );
}

export default ProgressCard;