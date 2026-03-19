import ActivityFeed from "./ActivityFeed";
import EPI from "./EPI";
import RiskTrend from "./RiskTrend";
import SystemHealth from "./SystemHealth";

export default function AnalyticsPanel() {
  return (
    <div className="grid grid-cols-1 gap-4">

      <div className="bg-white/10 p-4 rounded-xl">
        <ActivityFeed />
      </div>

      <div className="bg-white/10 p-4 rounded-xl">
        <EPI />
      </div>

      <div className="bg-white/10 p-4 rounded-xl">
        <RiskTrend />
      </div>

      <div className="bg-white/10 p-4 rounded-xl">
        <SystemHealth />
      </div>

    </div>
  );
}