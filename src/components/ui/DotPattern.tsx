export function DotPattern() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bottom-2 right-2 h-[90px] w-[90px] opacity-50"
      style={{
        backgroundImage: "radial-gradient(rgba(247,201,72,0.25) 1.5px, transparent 1.5px)",
        backgroundSize: "12px 12px",
      }}
    />
  );
}
