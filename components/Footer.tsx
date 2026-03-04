// Footer jako Server Component — brak "use client"
// Hover na linkach obsługuje CSS (.footer-link:hover w globals.css), nie JS
// Dzięki temu unikamy problemów z ładowaniem chunków Webpacka

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "var(--ink)",
        color: "rgba(255,255,255,0.45)",
        padding: "4rem 3rem 2.2rem",
      }}
    >
      <div
        className="footer-grid"
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1.4fr",
          gap: "3rem",
          marginBottom: "3rem",
        }}
      >
        {/* Kolumna 1 — logo + opis */}
        <div>
          {/* Logo: ikona + tekst w jednej linii */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.65rem",
              marginBottom: "0.85rem",
            }}
          >
            <Image
              src="/logo-icon.png"
              alt="Centrum Przebudzenie"
              width={28}
              height={23}
              style={{ filter: "brightness(0) invert(1)", opacity: 0.8 }}
            />
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.1rem",
                color: "white",
                fontWeight: 300,
              }}
            >
              Centrum Przebudzenie
            </span>
          </div>
          <p style={{ fontSize: "0.84rem", lineHeight: 1.7, maxWidth: 260 }}>
            Centrum zdrowia psychicznego w Katowicach. Psychoterapia, psychiatria
            i diagnoza psychologiczna dla dorosłych i dzieci.
          </p>
        </div>

        {/* Kolumna 2 — linki nawigacji */}
        <div>
          <div
            style={{
              fontSize: "0.62rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.2)",
              marginBottom: "1.1rem",
            }}
          >
            Strony
          </div>
          <ul
            style={{
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: "0.55rem",
            }}
          >
            {[
              { href: "/o-nas", label: "O nas" },
              { href: "/oferta", label: "Oferta" },
              { href: "/blog", label: "Blog" },
              { href: "/kontakt", label: "Kontakt" },
            ].map((link) => (
              <li key={link.href}>
                {/* .footer-link — hover zdefiniowany w globals.css, nie potrzeba JS */}
                <Link href={link.href} className="footer-link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Kolumna 3 — usługi */}
        <div>
          <div
            style={{
              fontSize: "0.62rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.2)",
              marginBottom: "1.1rem",
            }}
          >
            Oferta
          </div>
          <ul
            style={{
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: "0.55rem",
            }}
          >
            {[
              "Psychoterapia indywidualna",
              "Psychiatria",
              "Diagnoza ADHD",
              "Psychoterapia dzieci",
              "MBSR",
            ].map((item) => (
              <li key={item}>
                <Link href="/oferta" className="footer-link">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Kolumna 4 — kontakt */}
        <div>
          <div
            style={{
              fontSize: "0.62rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.2)",
              marginBottom: "1.1rem",
            }}
          >
            Kontakt
          </div>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}
          >
            {[
              { icon: "📞", text: "+48 575 072 425" },
              { icon: "✉️", text: "kontakt@przebudzeniecentrum.pl" },
              { icon: "📍", text: "Katowice" },
              { icon: "🕐", text: "Pon–Pt: 8:00–20:00" },
            ].map((item) => (
              <div
                key={item.text}
                style={{
                  display: "flex",
                  gap: "0.65rem",
                  alignItems: "flex-start",
                }}
              >
                <span style={{ fontSize: "0.8rem", opacity: 0.5 }}>
                  {item.icon}
                </span>
                <span style={{ fontSize: "0.82rem", lineHeight: 1.5 }}>
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dolna belka */}
      <div
        className="footer-bottom"
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          paddingTop: "1.4rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.18)" }}>
          © {year} Centrum Przebudzenie. Wszelkie prawa zastrzeżone.
        </span>
        <span style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.12)" }}>
          Katowice · Śląsk
        </span>
      </div>
    </footer>
  );
}
