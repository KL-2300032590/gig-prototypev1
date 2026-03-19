export default function TriggerLogic() {
  return (
    <div>
      <h3 className="title">Trigger Logic</h3>

      <div className="bar">
        <span>Rainfall</span>
        <div className="progress">
          <div style={{ width: "70%" }} />
        </div>
      </div>

      <div className="bar">
        <span>AQI</span>
        <div className="progress">
          <div style={{ width: "85%" }} />
        </div>
      </div>

      <div className="bar">
        <span>Temperature</span>
        <div className="progress">
          <div style={{ width: "40%" }} />
        </div>
      </div>

      <p className="sub mt">
        Payout triggers when any condition crosses threshold.
      </p>
    </div>
  );
}