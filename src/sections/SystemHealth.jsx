export default function SystemHealth() {
  const score = 98;

  return (
    <div>
      <h3>System Health</h3>
      <p className="text-green-400 text-xl">{score}% Auto Validated</p>
      <p className="text-sm opacity-70">Fraud detection active</p>
    </div>
  );
}