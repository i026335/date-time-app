import { useEffect, useMemo, useState } from "react";

const ZONES = [
  { label: "Brazil (São Paulo)", tz: "America/Sao_Paulo" },
  { label: "US West Coast (Los Angeles)", tz: "America/Los_Angeles" },
  { label: "New Zealand (Auckland)", tz: "Pacific/Auckland" },
];

function ZoneRow({ label, tz, epoch }) {
  const formatter = useMemo(
    () =>
      new Intl.DateTimeFormat(undefined, {
        dateStyle: "medium",
        timeStyle: "medium",
        timeZone: tz,
      ),
    [tz]
  );

  const formatted = formatter.format(epoch);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        border: "1px solid #e5e7eb",
        borderRadius: 8,
        padding: "0.75rem 1rem",
        background: "#f9fafb",
      }}
    >
      <span style={{ fontWeight: 600 }}>{label}</span>
      <span
        style={{
          fontVariantNumeric: "tabular-nums",
          fontSize: "1.25rem",
          letterSpacing: "0.02em",
        }}
        aria-label={`${label} time`}
      >
        {formatted}
      </span>
    </div>
  );
}

export default function TimeZones() {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{
        display: "grid",
        placeItems: "center",
        gap: "1rem",
        padding: "2rem 1rem",
      }}
    >
      <h1 style={{ margin: 0, textAlign: "center" }}>
        Current time in three time zones
      </h1>
      <div style={{ display: "grid", gap: "0.75rem", width: "min(880px, 92vw)" }}>
        {ZONES.map((z) => (
          <ZoneRow key={z.tz} label={z.label} tz={z.tz} epoch={now} />
        ))}
      </div>
    </div>
  );
}
