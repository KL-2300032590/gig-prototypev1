import useLiveData from "../useLiveData";

export default function SystemStatus() {
  const { zones } = useLiveData();

  const highRisk = zones.find(z => z.risk > 0.7);

  return (
    <div>
      <h3 className="title">System Status</h3>

      {highRisk ? (
        <>
          <p className="alert">
            🚨 High Risk Detected
          </p>
          <p className="sub">
            Location: Zone {highRisk.id}
          </p>
          <p className="sub">
            Trigger: Heavy Rain / Pollution
          </p>
          <p className="sub">
            Action: Auto Claim Initiated
          </p>
        </>
      ) : (
        <p className="sub">✅ System Stable</p>
      )}
    </div>
  );
}