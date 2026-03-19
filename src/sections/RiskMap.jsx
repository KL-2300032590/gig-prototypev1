import { MapContainer, TileLayer, Circle } from "react-leaflet";
import useLiveData from "../useLiveData";

export default function RiskMap() {
  const { zones } = useLiveData();

  return (
    <MapContainer
      center={[28.61, 77.23]}
      zoom={12}
      className="h-full w-full"
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {zones.map((z) => (
        <Circle
          key={z.id}
          center={[z.lat, z.lng]}
          radius={1200}
          pathOptions={{
            color:
              z.risk > 0.7
                ? "red"
                : z.risk > 0.4
                ? "orange"
                : "green",
            fillOpacity: z.risk,
          }}
        />
      ))}
    </MapContainer>
  );
}