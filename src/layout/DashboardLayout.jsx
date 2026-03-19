import RiskMap from "../sections/RiskMap";
import AnalyticsPanel from "../sections/AnalyticsPanel";

export default function DashboardLayout() {
  return (
    <div className="h-screen bg-black text-white flex">
      
      {/* LEFT: MAP */}
      <div className="w-2/3 h-full">
        <RiskMap />
      </div>

      {/* RIGHT: ANALYTICS */}
      <div className="w-1/3 p-4 overflow-y-auto backdrop-blur-lg bg-white/5 border-l border-white/10">
        <AnalyticsPanel />
      </div>

    </div>
  );
}