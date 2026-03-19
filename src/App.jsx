import LiveMapPanel from "./sections/LiveMapPanel";
import SystemStatus from "./sections/SystemStatus";
import TriggerLogic from "./sections/TriggerLogic";
import ActivityFeed from "./sections/ActivityFeed";
import EPI from "./sections/EPI";
import RiskTrend from "./sections/RiskTrend";
import AIInsights from "./sections/AIInsights";

export default function App() {
  return (
    <div className="app">

      <div className="banner">
        ⚠ DEMO MODE: Simulated AI Risk Engine • Live Data • No Real Transactions ⚠
      </div>

      <div className="layout">

        <div className="map">
          <LiveMapPanel />
        </div>

        <div className="panel">

          <h2 className="dashboard-title">
            GigShield – AI Risk Engine
          </h2>

          <div className="card"><SystemStatus /></div>
          <div className="card"><TriggerLogic /></div>
          <div className="card"><AIInsights /></div>
          <div className="card"><ActivityFeed /></div>
          <div className="card"><EPI /></div>
          <div className="card"><RiskTrend /></div>

        </div>

      </div>
    </div>
  );
}