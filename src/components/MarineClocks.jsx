import { useEffect, useMemo, useState } from "react";

const ZONES = [
  { label: "Brazil (São Paulo)", tz: "America/Sao_Paulo" },
  { label: "Palo Alto (US West)", tz: "America/Los_Angeles" },
  { label: "New Zealand (Auckland)", tz: "Pacific/Auckland" },
];

function AnalogClock({ label, tz, epoch }) {
  const size = 220;
  const radius = size / 2;

  const formatter = useMemo(
    () =>
      new Intl.DateTimeFormat(undefined, {
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
        hour12: false,
        timeZone: tz,
      }),
    [tz]
  );

  const parts = formatter.formatToParts(new Date(epoch));
  const get = (type) => Number(parts.find((p) => p.type === type)?.value ?? 0);

  const h24 = get("hour");
  const m = get("minute");
  const s = get("second");

  const hourAngle = ((h24 % 12) + m / 60 + s / 3600) * 30; // 360/12
  const minuteAngle = (m + s / 60) * 6; // 360/60
  const secondAngle = s * 6;

  const dialStyle = {
    position: "relative",
    width: size,
    height: size,
    borderRadius: "50%",
    background:
      "radial-gradient(circle at 50% 48%, #ffffff 0%, #f8fafc 60%, #eef2f7 100%)",
    border: "10px solid #caa66a", // brass-like
    boxShadow:
      "inset 0 0 30px rgba(0,0,0,0.08), inset 0 0 4px rgba(0,0,0,0.2), 0 8px 20px rgba(0,0,0,0.15)",
  };

  const handBase = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transformOrigin: "bottom center",
    borderRadius: 2,
  };

  const Hand = ({ angle, lengthPct, width, color, zIndex = 2 }) => (
    <div
      style={{
        ...handBase,
        width,
        height: `${lengthPct}%`,
        background: color,
        transform: `translate(-50%, -100%) rotate(${angle}deg)`,
        zIndex,
      }}
    />
  );

  return (
    <div style={{ display: "grid", placeItems: "center", gap: "0.5rem" }}>
      <div style={dialStyle} aria-label={`${label} analog clock`} role="img">
        {/* Tick marks */}
        {Array.from({ length: 60 }).map((_, i) => {
          const isHour = i % 5 === 0;
          const tickLen = isHour ? 16 : 8;
          const tickW = isHour ? 3 : 1.5;
          const translateY = -(radius - 16 - tickLen);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                inset: 0,
                display: "grid",
                placeItems: "center",
                transform: `rotate(${i * 6}deg)`,
              }}
            >
              <div
                style={{
                  width: tickW,
                  height: tickLen,
                  background: "#111827",
                  borderRadius: 1,
                  transform: `translateY(${translateY}px)`,
                  opacity: isHour ? 0.9 : 0.7,
                }}
              />
            </div>
          );
        })}

        {/* Hands */}
        <Hand angle={hourAngle} lengthPct={32} width={4} color="#111827" />
        <Hand angle={minuteAngle} lengthPct={42} width={3} color="#1f2937" />
        <Hand
          angle={secondAngle}
          lengthPct={46}
          width={2}
          color="#ef4444"
          zIndex={3}
        />

        {/* Center cap */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: 14,
            height: 14,
            background: "#111827",
            border: "3px solid #caa66a",
            borderRadius: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 4,
          }}
        />
      </div>
      <div style={{ fontWeight: 600, textAlign: "center" }}>{label}</div>
    </div>
  );
}

export default function MarineClocks() {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ display: "grid", gap: "1.5rem", padding: "2rem 1rem" }}>
      <h1 style={{ margin: 0, textAlign: "center" }}>Time zones</h1>
      <div
        style={{
          display: "grid",
          gap: "1.5rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          placeItems: "center",
          maxWidth: 980,
          margin: "0 auto",
        }}
      >
        {ZONES.map((z) => (
          <AnalogClock key={z.tz} label={z.label} tz={z.tz} epoch={now} />
        ))}
      </div>
    </div>
  );
}
