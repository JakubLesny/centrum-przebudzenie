// Layout specyficzny dla /studio — nadpisuje root layout
// Dzięki temu Nav i Footer NIE są renderowane w Sanity Studio
// Studio zajmuje cały ekran (position fixed, inset 0)

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "white",
      }}
    >
      {children}
    </div>
  );
}
