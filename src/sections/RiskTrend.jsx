import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";
import { useState, useEffect } from "react";

export default function RiskTrend() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => [
        ...prev.slice(-8),
        {
          time: new Date().toLocaleTimeString(),
          risk: Math.random(),
        },
      ]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h3 className="title">Risk Forecast</h3>
      <LineChart width={260} height={150} data={data}>
        <XAxis dataKey="time" hide />
        <YAxis domain={[0, 1]} hide />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="risk"
          stroke="#00f5d4"
          dot={false}
        />
      </LineChart>
    </div>
  );
}