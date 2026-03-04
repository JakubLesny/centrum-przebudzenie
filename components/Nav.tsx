"use client";
// "use client" oznacza, że ten komponent działa w przeglądarce (ma interaktywność).
// Większość komponentów w Next.js jest domyślnie Server Components (bez JS w przeglądarce).

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

// Typ usługi z cenami (przekazywany z layout.tsx — Server Component)
interface PricingService {
  _id: string;
  title: string;
  slug?: { current: string };
  category?: string;
  priceRange?: string;
  duration?: string;
}

// Formatowanie czasu trwania — dodaje "min" jeśli brakuje jednostki
function formatDuration(val: string): string {
  const trimmed = val.trim();
  if (/\d$/.test(trimmed)) return `${trimmed} min`;
  return trimmed;
}

// Formatowanie ceny — dodaje "zł" jeśli brakuje jednostki
function formatPrice(val: string): string {
  const trimmed = val.trim();
  if (/\d$/.test(trimmed)) return `${trimmed} zł`;
  return trimmed;
}

// Mapowanie kategorii Sanity → czytelne nazwy
const categoryLabels: Record<string, string> = {
  therapy: "Terapia",
  psychiatry: "Psychiatria",
  diagnosis: "Diagnoza",
  workshops: "Warsztaty i grupy",
  children: "Dzieci i młodzież",
};

// Kolejność kategorii w dropdownie
const categoryOrder = ["therapy", "psychiatry", "diagnosis", "children", "workshops"];

export default function Nav({
  pricingServices = [],
}: {
  pricingServices?: PricingService[];
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname(); // Aktualna ścieżka URL

  // Nasłuchuj scrolla — po 40px dodaj klasę zmieniającą wygląd nav
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Zamknij menu po zmianie strony
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Grupowanie usług wg kategorii (memoizowane — nie przelicza się przy każdym renderze)
  const groupedServices = useMemo(() => {
    const groups: Record<string, PricingService[]> = {};
    for (const s of pricingServices) {
      const cat = s.category ?? "therapy";
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(s);
    }
    // Sortuj wg ustalonej kolejności
    const sorted: { category: string; label: string; items: PricingService[] }[] = [];
    for (const cat of categoryOrder) {
      if (groups[cat]) {
        sorted.push({
          category: cat,
          label: categoryLabels[cat] ?? cat,
          items: groups[cat],
        });
      }
    }
    // Dodaj ewentualne niezdefiniowane kategorie na końcu
    for (const cat of Object.keys(groups)) {
      if (!categoryOrder.includes(cat)) {
        sorted.push({
          category: cat,
          label: categoryLabels[cat] ?? cat,
          items: groups[cat],
        });
      }
    }
    return sorted;
  }, [pricingServices]);

  const links = [
    { href: "/o-nas", label: "O nas" },
    { href: "/oferta", label: "Oferta" },
    { href: "/blog", label: "Blog" },
    { href: "/aktualnosci", label: "Aktualności" },
    { href: "/wydarzenia", label: "Wydarzenia" },
  ];

  const isActive = (href: string) => pathname === href;
  const isHome = pathname === "/";

  const hasPricing = groupedServices.length > 0;

  // Blokuj scroll body gdy mobile menu jest otwarte
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: scrolled ? "0.9rem 3rem" : "1.4rem 3rem",
        background: scrolled
          ? "rgba(255,255,255,0.95)"
          : isHome
          ? "transparent"
          : "rgba(248,245,240,0.95)",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(238,235,228,0.8)" : "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transition: "all 0.4s cubic-bezier(0.25,0.46,0.45,0.94)",
      }}
    >
      {/* LOGO */}
      <Link
        href="/"
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: "0.7rem",
          color: isHome && !scrolled && !menuOpen ? "white" : "var(--ink)",
          transition: "color 0.4s",
          zIndex: 1002,
        }}
      >
        <Image
          src="/logo-icon.png"
          alt="Centrum Przebudzenie"
          width={32}
          height={26}
          style={{ flexShrink: 0 }}
          priority
        />
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.15 }}>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.05rem",
              fontWeight: 400,
              letterSpacing: "0.03em",
            }}
          >
            Centrum Przebudzenie
          </span>
          <span
            style={{
              fontSize: "0.6rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              opacity: 0.45,
            }}
          >
            Katowice
          </span>
        </div>
      </Link>

      {/* ── HAMBURGER BUTTON (mobile only) ─────────────────────── */}
      <button
        className="nav-hamburger"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"}
        aria-expanded={menuOpen}
        style={{
          color: menuOpen ? "white" : (isHome && !scrolled ? "white" : "var(--ink)"),
        }}
      >
        <span className={`hamburger-line ${menuOpen ? "hamburger-open" : ""}`} />
        <span className={`hamburger-line ${menuOpen ? "hamburger-open" : ""}`} />
        <span className={`hamburger-line ${menuOpen ? "hamburger-open" : ""}`} />
      </button>

      {/* ── MOBILE MENU (fullscreen overlay) ────────────────────── */}
      <div className={`nav-mobile-menu ${menuOpen ? "nav-mobile-menu--open" : ""}`}>
        <nav className="nav-mobile-inner">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-mobile-link ${isActive(link.href) ? "nav-mobile-link--active" : ""}`}
            >
              {link.label}
            </Link>
          ))}

          {/* Cennik inline w mobile menu */}
          {hasPricing ? (
            <div className="nav-mobile-pricing">
              <div className="nav-mobile-pricing-header">Cennik</div>
              {groupedServices.map((group) => (
                <div key={group.category} className="nav-mobile-pricing-group">
                  <div className="nav-mobile-pricing-category">{group.label}</div>
                  {group.items.map((service) => (
                    <Link
                      key={service._id}
                      href={`/oferta/${service.slug?.current ?? ""}`}
                      className="nav-mobile-pricing-item"
                    >
                      <span>{service.title}</span>
                      <span className="nav-mobile-pricing-meta">
                        {service.duration ? (
                          <span>{formatDuration(service.duration)}</span>
                        ) : null}
                        {service.priceRange ? (
                          <span className="nav-mobile-pricing-price">{formatPrice(service.priceRange)}</span>
                        ) : null}
                      </span>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          ) : null}

          <Link href="/kontakt" className="nav-mobile-cta">
            Umów wizytę
          </Link>
        </nav>
      </div>

      {/* LINKI (desktop) */}
      <nav
        className="nav-links"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "2.4rem",
          listStyle: "none",
        }}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            style={{
              fontSize: "0.81rem",
              letterSpacing: "0.04em",
              color:
                isActive(link.href)
                  ? "var(--purple)"
                  : isHome && !scrolled
                  ? "rgba(255,255,255,0.82)"
                  : "var(--ink-soft)",
              borderBottom: isActive(link.href)
                ? "1px solid var(--purple-light)"
                : "1px solid transparent",
              paddingBottom: "2px",
              transition: "color 0.25s, border-color 0.25s",
            }}
          >
            {link.label}
          </Link>
        ))}

        {/* ── CENNIK — dropdown z cenami usług ──────────────────────── */}
        {hasPricing ? (
          <div className="pricing-trigger">
            <span
              style={{
                fontSize: "0.81rem",
                letterSpacing: "0.04em",
                color: isHome && !scrolled
                  ? "rgba(255,255,255,0.82)"
                  : "var(--ink-soft)",
                paddingBottom: "2px",
                transition: "color 0.25s",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "0.3rem",
              }}
            >
              Cennik
              <svg
                width="10"
                height="6"
                viewBox="0 0 10 6"
                fill="none"
                style={{ opacity: 0.5, transition: "transform 0.25s" }}
                className="pricing-chevron"
              >
                <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>

            {/* Dropdown panel */}
            <div className="pricing-dropdown">
              {/* Nagłówek dropdowna */}
              <div className="pricing-dropdown-header">
                <span>Cennik usług</span>
                <Link href="/oferta" className="pricing-dropdown-link">
                  Pełna oferta →
                </Link>
              </div>

              {/* Grupy kategorii */}
              <div className="pricing-dropdown-body">
                {groupedServices.map((group) => (
                  <div key={group.category} className="pricing-dropdown-group">
                    <div className="pricing-dropdown-category">
                      {group.label}
                    </div>
                    {group.items.map((service) => (
                      <Link
                        key={service._id}
                        href={`/oferta/${service.slug?.current ?? ""}`}
                        className="pricing-dropdown-item"
                      >
                        <span className="pricing-dropdown-title">
                          {service.title}
                        </span>
                        <span className="pricing-dropdown-meta">
                          {service.duration ? (
                            <span className="pricing-dropdown-duration">
                              {formatDuration(service.duration)}
                            </span>
                          ) : null}
                          {service.priceRange ? (
                            <span className="pricing-dropdown-price">
                              {formatPrice(service.priceRange)}
                            </span>
                          ) : null}
                        </span>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>

              {/* CTA na dole */}
              <div className="pricing-dropdown-footer">
                <Link href="/kontakt" className="pricing-dropdown-cta">
                  Umów wizytę →
                </Link>
              </div>
            </div>
          </div>
        ) : null}

        <Link
          href="/kontakt"
          className="nav-cta-btn"
        >
          Umów wizytę
        </Link>
      </nav>
    </header>
  );
}
