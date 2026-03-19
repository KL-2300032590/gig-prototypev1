import { MapContainer, TileLayer, Circle, CircleMarker } from "react-leaflet";
import useLiveData from "../useLiveData";

export default function LiveMapPanel() {
  const { zones } = useLiveData();
  const active = zones.find(z => z.risk > 0.7);

  return (
    <div style={{ height: "100%", position: "relative" }}>

      {/* 🌧️ Rain overlay */}
      <div className="rain-overlay"></div>

      {/* 🌍 MAP (THIS IS THE FIXED PART) */}
      <MapContainer
        center={[28.61, 77.23]}
        zoom={12}
        style={{ height: "100%", width: "100%", zIndex: 1 }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* 🔴 Risk zones */}
        {zones.map((z) => (
          <Circle
            key={z.id}
            center={[z.lat, z.lng]}
            radius={1200}
            pathOptions={{
              color:
                z.risk > 0.7
                  ? "#ef4444"
                  : z.risk > 0.4
                  ? "#facc15"
                  : "#22c55e",
              fillOpacity: 0.4,
            }}
          />
        ))}

        {/* 👥 Worker dots */}
        {zones.map((z) => (
          <CircleMarker
            key={"w" + z.id}
            center={[
              z.lat + Math.random() * 0.01,
              z.lng + Math.random() * 0.01,
            ]}
            radius={4}
            pathOptions={{ color: "#00f5d4" }}
          />
        ))}
      </MapContainer>

      {/* 🧠 TOP INFO */}
      <div className="map-overlay">
        <h3>Live Disruption Map</h3>
        {active ? (
          <>
            <p className="danger">⚠ High Disruption</p>
            <p>Zone: {active.id}</p>
            <p>Condition: Rain / AQI</p>
          </>
        ) : (
          <p className="safe">✔ Normal</p>
        )}
      </div>

      {/* 🛡️ FOOTER */}
      <div className="map-footer">
        {active ? "🛡 Shield Active" : "Monitoring..."}
      </div>

    </div>
  );
}