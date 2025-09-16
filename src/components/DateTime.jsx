import { useEffect, useState } from "react";

export default function DateTime() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="date-time" style={{ display: "grid", placeItems: "center", minHeight: "60vh", gap: "0.5rem" }}>
      <h1 style={{ margin: 0 }}>Current date and time</h1>
      <div className="clock" aria-live="polite" style={{ fontSize: "1.75rem", fontVariantNumeric: "tabular-nums" }}>
        {now.toLocaleString(
      </div>
    </div>
  );
}
