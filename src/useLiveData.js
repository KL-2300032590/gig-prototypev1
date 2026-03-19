import { useEffect, useState } from "react";

export default function useLiveData() {
  const [data, setData] = useState({
    zones: [],
    events: [],
    epi: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const zones = [
        { id: 1, lat: 28.61, lng: 77.23, risk: Math.random() },
        { id: 2, lat: 28.55, lng: 77.20, risk: Math.random() },
        { id: 3, lat: 28.65, lng: 77.28, risk: Math.random() },
      ];

      const messages = [
        "AQI spike → Pollution Shield Activated",
        "Heavy Rain → Risk increased",
        "Flood alert → Auto payout triggered",
      ];

      const event = {
        time: new Date().toLocaleTimeString(),
        text:
          messages[Math.floor(Math.random() * messages.length)] +
          " (" +
          Math.random().toFixed(2) +
          ")",
      };

      setData((prev) => ({
        zones,
        events: [event, ...prev.events.slice(0, 6)],
        epi: prev.epi + Math.floor(Math.random() * 2000),
      }));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return data;
}