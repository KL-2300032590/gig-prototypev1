import useLiveData from "../useLiveData";

export default function AIInsights() {
  const { zones } = useLiveData();

  const zone = zones.find(z => z.risk > 0.7);

  return (
    <div>
      <h3 className="title">AI Insight</h3>

      {zone ? (
        <>
          <p className="insight">
            📊 High disruption probability detected in Zone {zone.id}.
          </p>

          <p className="sub">
            Rainfall intensity exceeded threshold → delivery drop expected.
          </p>

          <p className="sub">
            Estimated income loss: ₹300–₹500 per worker.
          </p>

          <p className="sub highlight">
            ✔ Auto payout triggered to prevent income loss.
          </p>
        </>
      ) : (
        <p className="sub">System monitoring environment conditions...</p>
      )}
    </div>
  );
}