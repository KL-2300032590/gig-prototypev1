import useLiveData from "../useLiveData";

export default function EPI() {
  const { epi } = useLiveData();

  return (
    <div>
      <h3 className="title">Earnings Protected</h3>
      <h1 className="epi">₹{epi}</h1>
      <p className="sub">Live impact this session</p>
    </div>
  );
}