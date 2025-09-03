export default function Header() {
  return (
    <header
      style={{
        padding: "12px 24px",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 18 }}>Static Wiki</div>
      <div style={{ color: "var(--muted)" }}>Docs • Static site</div>
    </header>
  );
}
