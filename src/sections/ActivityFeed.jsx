import useLiveData from "../useLiveData";

export default function ActivityFeed() {
  const { events } = useLiveData();

  return (
    <div>
      <h3 className="title">Live Trigger Feed</h3>

      {events.map((e, i) => (
        <div key={i} className="feed-item">
          <span className="time">{e.time}</span>
          <span className="text">{e.text}</span>
        </div>
      ))}
    </div>
  );
}