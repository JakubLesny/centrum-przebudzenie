// Strona główna — Server Component (pobiera dane z Sanity po stronie serwera)
// Nie ma "use client" — kod wykonuje się na serwerze, trafia jako gotowy HTML.
// Interaktywne elementy (TeamCard) są oddzielnymi Client Components.

import Link from "next/link";
import Image from "next/image";
import {
  getFeaturedTeamMembers,
  getLatestPosts,
  getFeaturedServices,
  getSiteSettings,
  getLatestNews,
  getFeaturedUpcomingEvents,
  getFeaturedTestimonials,
  getSpaces,
} from "@/lib/sanity/queries";
import dynamic from "next/dynamic";

const TeamCard = dynamic(() => import("@/components/TeamCard"), {
  ssr: true,
});
import { urlFor } from "@/lib/sanity/client";

export default async function HomePage() {
  const [settings, teamMembers, latestPosts, featuredServices, latestNews, upcomingEvents, testimonials, spaces] =
    await Promise.all([
      getSiteSettings(),
      getFeaturedTeamMembers(),
      getLatestPosts(),
      getFeaturedServices(),
      getLatestNews(),
      getFeaturedUpcomingEvents(),
      getFeaturedTestimonials(),
      getSpaces(),
    ]);

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        className="hero-grid"
        style={{
          minHeight: "100vh",
          background: "var(--ink)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Lewa strona — tekst */}
        <div
          className="hero-text"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "9rem 4rem 6rem 3rem",
            position: "relative",
            zIndex: 2,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "2rem",
            }}
          >
            <div
              style={{ width: 28, height: 1, background: "var(--purple-mid)" }}
            />
            <span
              className="label"
              style={{ color: "var(--purple-mid)" }}
            >
              Centrum Zdrowia Psychicznego · Katowice
            </span>
          </div>

          <h1
            className="heading-xl"
            style={{ color: "white", marginBottom: "1.75rem", maxWidth: 520 }}
          >
            {settings?.heroHeadline ?? "Tu możesz\nbyć sobą."}
          </h1>

          <p
            style={{
              fontSize: "1rem",
              color: "rgba(255,255,255,0.58)",
              lineHeight: 1.75,
              maxWidth: 420,
              marginBottom: "2.8rem",
            }}
          >
            {settings?.heroSubtitle ??
              "Psychoterapia, psychiatria i diagnostyka w jednym miejscu — z troską, bez oceniania, dla dorosłych i dzieci."}
          </p>

          <div style={{ display: "flex", gap: "1.2rem", alignItems: "center" }}>
            <Link
              href="/kontakt"
              className="btn"
              style={{ background: "var(--purple)", color: "white" }}
            >
              Umów wizytę
            </Link>
            <Link
              href="/oferta"
              className="btn-ghost"
              style={{
                color: "rgba(255,255,255,0.65)",
                borderBottomColor: "rgba(255,255,255,0.2)",
              }}
            >
              Poznaj ofertę →
            </Link>
          </div>

          {/* Stats */}
          <div
            className="stats-row"
            style={{
              display: "flex",
              gap: "2.5rem",
              marginTop: "4rem",
              paddingTop: "2rem",
              borderTop: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            {[
              { num: "10+", label: "specjalistów" },
              { num: "12", label: "form pomocy" },
              { num: "5+", label: "lat w Katowicach" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "2rem",
                    fontWeight: 300,
                    color: "var(--amber)",
                    lineHeight: 1,
                    marginBottom: "0.25rem",
                  }}
                >
                  {stat.num}
                </div>
                <div
                  className="label"
                  style={{ color: "rgba(255,255,255,0.28)" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Prawa strona — zdjęcie zespołu + logo */}
        <div className="hero-image" style={{ position: "relative", overflow: "hidden" }}>
          {/* Zdjęcie zespołu jako tło */}
          <Image
            src="/team-group.jpg"
            alt="Zespół Centrum Przebudzenie"
            fill
            priority
            sizes="50vw"
            style={{
              objectFit: "cover",
              objectPosition: "center 20%",
              filter: "saturate(0.8) brightness(0.9)",
            }}
          />

          {/* Gradient lewy — płynne przejście z lewej kolumny */}
          <div
            style={{
              position: "absolute",
              left: 0, top: 0, bottom: 0,
              width: "120px",
              background: "linear-gradient(to right, var(--ink) 0%, transparent 100%)",
              zIndex: 2,
              pointerEvents: "none",
            }}
          />

          {/* Ciemna nakładka */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to bottom, rgba(26,18,36,0.25) 0%, rgba(26,18,36,0.05) 50%, rgba(26,18,36,0.18) 100%)",
              zIndex: 1,
              pointerEvents: "none",
            }}
          />

          {/* Logo — subtelnie w prawym dolnym rogu */}
          <div
            className="hero-logo-badge"
            style={{
              position: "absolute",
              bottom: "1.2rem",
              right: "1.5rem",
              zIndex: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              pointerEvents: "none",
            }}
          >
            {/* Delikatna poświata za logo */}
            <div
              style={{
                position: "absolute",
                bottom: "-0.5rem",
                width: "140px",
                height: "100px",
                borderRadius: "50%",
                background: "radial-gradient(ellipse, rgba(26,18,36,0.25) 0%, transparent 72%)",
                pointerEvents: "none",
              }}
            />
            <Image
              src="/logo-full.png"
              alt="Centrum Przebudzenie — Centrum Psychoterapii i Wsparcia Pedagogicznego"
              width={300}
              height={233}
              priority
              style={{
                width: "120px",
                height: "auto",
                position: "relative",
                zIndex: 1,
                opacity: 0.9,
              }}
            />
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ─────────────────────────────────────────────────────── */}
      {/* Pasek z kluczowymi informacjami (adres, telefon, godziny, certyfikat).
          Pojawia się od razu po hero — odpowiada na pytania "gdzie, kiedy, jak"
          bez potrzeby scrollowania. Buduje zaufanie i pomaga w lokalnym SEO. */}
      <div
        className="trust-bar"
        style={{
          background: "var(--purple)",
          padding: "1.6rem 3rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
          flexWrap: "wrap",
          overflow: "hidden",
        }}
      >
        <div className="trust-bar-item">
          <span className="trust-bar-icon">🏆</span>
          <div>
            <span style={{ fontSize: "0.63rem", letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.6, display: "block" }}>
              Certyfikat Jakości
            </span>
            <span style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 400, color: "var(--amber-light)" }}>
              ZnanyLekarz 2025
            </span>
          </div>
        </div>

        <div className="trust-bar-sep" style={{ width: 1, height: 36, background: "rgba(255,255,255,0.15)", flexShrink: 0 }} />

        <div className="trust-bar-item">
          <span className="trust-bar-icon">📍</span>
          <div>
            <span style={{ fontSize: "0.63rem", letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.6, display: "block" }}>
              Lokalizacja
            </span>
            <span style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 400 }}>
              ul. Dobrego Urobku 13, Katowice
            </span>
          </div>
        </div>

        <div className="trust-bar-sep" style={{ width: 1, height: 36, background: "rgba(255,255,255,0.15)", flexShrink: 0 }} />

        <div className="trust-bar-item">
          <span className="trust-bar-icon">⏰</span>
          <div>
            <span style={{ fontSize: "0.63rem", letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.6, display: "block" }}>
              Godziny przyjęć
            </span>
            <span style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 400 }}>
              Pon – Pt: 9:00 – 21:00
            </span>
          </div>
        </div>

        <div className="trust-bar-sep" style={{ width: 1, height: 36, background: "rgba(255,255,255,0.15)", flexShrink: 0 }} />

        <a
          href="tel:+48575072425"
          className="trust-bar-item"
          style={{ textDecoration: "none" }}
        >
          <span className="trust-bar-icon">📞</span>
          <div>
            <span style={{ fontSize: "0.63rem", letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.6, display: "block" }}>
              Telefon
            </span>
            <span style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 400, color: "var(--amber-light)" }}>
              +48 575 072 425
            </span>
          </div>
        </a>
      </div>

      {/* ── MANIFEST / CYTAT ──────────────────────────────────────────────── */}
      <section
        style={{
          background: "var(--purple-pale)",
          padding: "5rem 3rem",
          textAlign: "center",
          borderBottom: "1px solid var(--purple-light)",
        }}
      >
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <blockquote
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontWeight: 300,
              fontSize: "clamp(1.4rem, 2.8vw, 2.2rem)",
              lineHeight: 1.5,
              color: "var(--ink)",
              marginBottom: "1.5rem",
            }}
          >
            „Przebudzenie to nie jeden wielki moment. To codzienne, małe kroki
            ku temu, żeby lepiej rozumieć siebie."
          </blockquote>
          <div
            style={{
              width: 40, height: 1,
              background: "var(--purple-mid)",
              margin: "0 auto 0.85rem",
            }}
          />
          <p className="label">Centrum Przebudzenie · Katowice</p>
        </div>
      </section>

      {/* ── DLA KOGO JESTEŚMY ────────────────────────────────────────────────── */}
      {/* 4 karty z ikonami SVG — jasne tło, elegancki hover z fioletową linią */}
      <section style={{ padding: "6rem 3rem", background: "var(--cream)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ marginBottom: "3.5rem" }}>
            <p className="label-purple" style={{ marginBottom: "0.6rem", display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <span style={{ display: "inline-block", width: 18, height: 1, background: "var(--purple-mid)", opacity: 0.65 }} />
              Dla kogo jesteśmy
            </p>
            <h2 className="heading-lg">
              Pomagamy <em style={{ fontStyle: "italic", color: "var(--amber)" }}>każdemu</em>,
              {" "}kto chce się zmienić
            </h2>
          </div>

          <div className="for-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.4rem" }}>
            {/* Dorosłych */}
            <div className="for-card">
              <svg width="40" height="40" viewBox="0 0 44 44" fill="none" style={{ marginBottom: "1.2rem", opacity: 0.72 }}>
                <circle cx="22" cy="14" r="8" stroke="var(--purple)" strokeWidth="1.5"/>
                <path d="M6 40c0-8.837 7.163-16 16-16s16 7.163 16 16" stroke="var(--purple)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.12rem", fontWeight: 400, color: "var(--ink)", marginBottom: "0.6rem" }}>
                Dorosłych
              </h3>
              <p style={{ fontSize: "0.84rem", color: "var(--stone)", lineHeight: 1.68 }}>
                Lęk, stres, kryzysy życiowe, problemy w relacjach — pracujemy z Tobą w bezpiecznej, poufnej przestrzeni.
              </p>
            </div>

            {/* Dzieci i Młodzież */}
            <div className="for-card">
              <svg width="40" height="40" viewBox="0 0 44 44" fill="none" style={{ marginBottom: "1.2rem", opacity: 0.72 }}>
                <circle cx="16" cy="15" r="6" stroke="var(--purple)" strokeWidth="1.5"/>
                <circle cx="30" cy="18" r="4.5" stroke="var(--purple)" strokeWidth="1.5"/>
                <path d="M4 38c0-6.627 5.373-12 12-12s12 5.373 12 12" stroke="var(--purple)" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M30 29c4.418 0 8 3.582 8 8" stroke="var(--purple)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.12rem", fontWeight: 400, color: "var(--ink)", marginBottom: "0.6rem" }}>
                Dzieci i Młodzież
              </h3>
              <p style={{ fontSize: "0.84rem", color: "var(--stone)", lineHeight: 1.68 }}>
                Trudności emocjonalne, szkolne i społeczne. Wspieramy młodych i ich rodziców — razem budujemy dobro dziecka.
              </p>
            </div>

            {/* Diagnoza */}
            <div className="for-card">
              <svg width="40" height="40" viewBox="0 0 44 44" fill="none" style={{ marginBottom: "1.2rem", opacity: 0.72 }}>
                <path d="M22 8c-6.627 0-12 5.373-12 12 0 5.523 3.731 10.176 8.838 11.563L22 36l3.162-4.437C30.269 30.176 34 25.523 34 20c0-6.627-5.373-12-12-12z" stroke="var(--purple)" strokeWidth="1.5"/>
                <circle cx="22" cy="20" r="4" stroke="var(--purple)" strokeWidth="1.5"/>
              </svg>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.12rem", fontWeight: 400, color: "var(--ink)", marginBottom: "0.6rem" }}>
                Szukających diagnozy
              </h3>
              <p style={{ fontSize: "0.84rem", color: "var(--stone)", lineHeight: 1.68 }}>
                Profesjonalna diagnoza ADHD, zaburzeń osobowości i psychologiczna — dla dzieci, młodzieży i dorosłych.
              </p>
            </div>

            {/* Psychiatria */}
            <div className="for-card">
              <svg width="40" height="40" viewBox="0 0 44 44" fill="none" style={{ marginBottom: "1.2rem", opacity: 0.72 }}>
                <path d="M8 22h28M22 8v28" stroke="var(--purple)" strokeWidth="1.5" strokeLinecap="round"/>
                <circle cx="22" cy="22" r="14" stroke="var(--purple)" strokeWidth="1.5"/>
              </svg>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.12rem", fontWeight: 400, color: "var(--ink)", marginBottom: "0.6rem" }}>
                Wsparcia psychiatrycznego
              </h3>
              <p style={{ fontSize: "0.84rem", color: "var(--stone)", lineHeight: 1.68 }}>
                Szybka pomoc psychiatryczna w Katowicach. Dobieramy leczenie we współpracy z psychoterapeutą.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── USŁUGI ──────────────────────────────────────────────────────────── */}
      <section style={{ padding: "6rem 3rem", background: "var(--white)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: "3rem",
            }}
          >
            <div>
              <p className="label-purple" style={{ marginBottom: "0.6rem" }}>
                Nasza oferta
              </p>
              <h2 className="heading-lg">Jak możemy Ci pomóc</h2>
            </div>
            <Link href="/oferta" className="btn-ghost">
              Cała oferta →
            </Link>
          </div>

          <div
            className="service-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1px",
              background: "var(--fog)",
              border: "1px solid var(--fog)",
            }}
          >
            {(featuredServices.length > 0
              ? featuredServices
              : [
                  { _id: "1", title: "Psychoterapia indywidualna", shortDescription: "Praca z doświadczonym terapeutą jeden na jeden.", slug: { current: "" } },
                  { _id: "2", title: "Psychiatria", shortDescription: "Diagnostyka i leczenie farmakologiczne.", slug: { current: "" } },
                  { _id: "3", title: "Diagnoza ADHD", shortDescription: "Kompleksowa diagnoza dla dzieci i dorosłych.", slug: { current: "" } },
                  { _id: "4", title: "Psychoterapia dzieci", shortDescription: "Wsparcie terapeutyczne dla młodszych pacjentów.", slug: { current: "" } },
                  { _id: "5", title: "MBSR", shortDescription: "8-tygodniowy program redukcji stresu.", slug: { current: "" } },
                  { _id: "6", title: "Kręgi Kobiet", shortDescription: "Przestrzeń spotkania i wsparcia dla kobiet.", slug: { current: "" } },
                ]
            ).slice(0, 6).map(
              (service: {
                _id: string;
                title: string;
                shortDescription?: string;
                slug?: { current: string };
              }) => (
                <Link
                  key={service._id}
                  href={`/oferta/${service.slug?.current ?? ""}`}
                  className="service-grid-item"
                  style={{
                    background: "var(--white)",
                    padding: "2.5rem 2rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.75rem",
                  }}
                >
                  <h3 className="heading-md">{service.title}</h3>
                  <p
                    style={{
                      fontSize: "0.88rem",
                      color: "var(--stone)",
                      lineHeight: 1.65,
                    }}
                  >
                    {service.shortDescription}
                  </p>
                  <span
                    style={{
                      color: "var(--purple)",
                      fontSize: "0.82rem",
                      marginTop: "auto",
                    }}
                  >
                    Dowiedz się więcej →
                  </span>
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      {/* ── ZESPÓŁ ──────────────────────────────────────────────────────────── */}
      <section className="cv-auto section-responsive" style={{ padding: "6rem 3rem", background: "var(--cream)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div
            className="team-header"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "3rem",
              marginBottom: "3.5rem",
              alignItems: "end",
            }}
          >
            <div>
              <p className="label" style={{ marginBottom: "0.6rem" }}>
                Nasi specjaliści
              </p>
              <h2 className="heading-lg">
                Zespół, który{" "}
                <em style={{ fontStyle: "italic", color: "var(--stone)" }}>
                  dopełnia się
                </em>{" "}
                wiedzą
              </h2>
            </div>
            <div>
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "var(--stone)",
                  lineHeight: 1.78,
                  maxWidth: 420,
                  marginBottom: "1.5rem",
                }}
              >
                Każdy specjalista wnosi unikalną perspektywę. Razem tworzymy
                przestrzeń, w której znajdziesz wsparcie dopasowane do Twoich
                potrzeb.
              </p>
              <Link href="/o-nas" className="btn-ghost">
                Poznaj cały zespół →
              </Link>
            </div>
          </div>

          <div
            className="team-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "1.5rem",
            }}
          >
            {teamMembers?.length > 0 ? (
              teamMembers.map(
                (
                  member: {
                    _id: string;
                    name: string;
                    role: string;
                    photo?: object;
                    specializations?: string[];
                  },
                  i: number
                ) => <TeamCard key={member._id} member={member} index={i} />
              )
            ) : (
              [1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  style={{ background: "var(--fog)", aspectRatio: "3/4", borderRadius: "2px" }}
                >
                  <div style={{ height: "75%", background: "var(--stone)", opacity: 0.15 }} />
                  <div style={{ padding: "1rem" }}>
                    <div style={{ height: 16, background: "var(--stone)", opacity: 0.2, borderRadius: 2, marginBottom: 8 }} />
                    <div style={{ height: 12, background: "var(--stone)", opacity: 0.15, borderRadius: 2, width: "60%" }} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ── JAK ZACZĄĆ ─────────────────────────────────────────────────────── */}
      {/* Sekcja "3 kroki" redukuje barierę wejścia — pacjent wie dokładnie co
          zrobić, żeby umówić pierwszą wizytę. Klasyczny conversion pattern. */}
      <section className="cv-auto section-responsive" style={{ padding: "6rem 3rem", background: "var(--white)" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          {/* Nagłówek */}
          <div style={{ textAlign: "center", marginBottom: "4.5rem" }}>
            <p className="label-purple" style={{ marginBottom: "0.6rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.6rem" }}>
              <span style={{ display: "inline-block", width: 20, height: 1, background: "var(--purple-mid)", opacity: 0.65 }} />
              Jak zacząć
              <span style={{ display: "inline-block", width: 20, height: 1, background: "var(--purple-mid)", opacity: 0.65 }} />
            </p>
            <h2 className="heading-lg">Trzy kroki do pierwszej wizyty</h2>
          </div>

          {/* Linia łącząca kroki */}
          <div style={{ position: "relative" }}>
            <div
              className="process-line"
              style={{
                position: "absolute",
                top: "1.4rem",
                left: "calc(16.67% + 1rem)",
                right: "calc(16.67% + 1rem)",
                height: 1,
                background: "linear-gradient(to right, var(--purple-light), var(--purple-mid), var(--purple-light))",
                opacity: 0.45,
              }}
            />
            <div
              className="process-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 0,
              }}
            >
              {[
                {
                  n: "1",
                  title: "Wybierz specjalistę",
                  desc: "Przejrzyj nasz zespół i znajdź osobę, której podejście do Ciebie przemawia. Nie wiesz od czego zacząć? Zadzwoń — pomożemy.",
                },
                {
                  n: "2",
                  title: "Umów wizytę online",
                  desc: "Zarezerwuj termin przez ZnanyLekarz lub zadzwoń do nas. Potwierdzenie otrzymasz SMS-em w ciągu kilku minut.",
                },
                {
                  n: "3",
                  title: "Przyjdź lub połącz się",
                  desc: "Oferujemy wizyty stacjonarne w Katowicach i sesje online. Pierwsze spotkanie to konsultacja wstępna — bez zobowiązań.",
                },
              ].map((step) => (
                <div key={step.n} className="process-step">
                  <div className="process-step-num">{step.n}</div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.08rem",
                      fontWeight: 400,
                      color: "var(--ink)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {step.title}
                  </h3>
                  <p style={{ fontSize: "0.84rem", color: "var(--stone)", lineHeight: 1.72 }}>
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA pod krokami */}
          <div style={{ textAlign: "center", marginTop: "3.5rem" }}>
            <Link
              href="/kontakt"
              className="btn"
              style={{ background: "var(--purple)", color: "white" }}
            >
              Umów pierwszą wizytę
            </Link>
          </div>
        </div>
      </section>

      {/* ── NASZE PRZESTRZENIE ──────────────────────────────────────────────── */}
      {/* Galeria pomieszczeń — asymetryczny grid zdjęć.
          Redukcja lęku przed pierwszą wizytą: pacjent "widzi" miejsce zanim tu trafi.
          Pierwsze zdjęcie zajmuje 2 rzędy (wysokie), czwarte rozciąga się na 2 kolumny. */}
      <section className="cv-auto section-responsive" style={{ padding: "6rem 3rem", background: "var(--cream)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>

          {/* Nagłówek sekcji */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: "2.8rem",
              gap: "2rem",
            }}
          >
            <div>
              <p
                className="label-purple"
                style={{
                  marginBottom: "0.5rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.6rem",
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    width: 20,
                    height: 1,
                    background: "var(--purple-mid)",
                    opacity: 0.65,
                  }}
                />
                Centrum Przebudzenie
              </p>
              <h2 className="heading-lg" style={{ marginBottom: 0 }}>
                Nasze przestrzenie
              </h2>
            </div>
            <p
              style={{
                maxWidth: 340,
                fontSize: "0.9rem",
                lineHeight: 1.65,
                color: "var(--stone)",
                textAlign: "right",
              }}
            >
              Gabinety stworzone z myślą o bezpieczeństwie i komforcie —
              każda przestrzeń sprzyja otwartości i pracy nad sobą.
            </p>
          </div>

          {/* Grid zdjęć */}
          {spaces?.length > 0 ? (
            <div className="spaces-grid">
              {spaces.slice(0, 4).map(
                (space: { _id: string; name: string; caption?: string; photo?: object }, idx: number) => (
                  <div
                    key={space._id}
                    className="spaces-grid-item"
                    style={{
                      /* Pierwsze zdjęcie (pionowe) — min-height aby było wyższe */
                      minHeight: idx === 0 ? 540 : 260,
                    }}
                  >
                    {space.photo ? (
                      <Image
                        src={urlFor(space.photo)
                          .width(idx === 0 ? 640 : 580)
                          .height(idx === 0 ? 900 : 440)
                          .url()}
                        alt={space.name}
                        fill
                        sizes={
                          idx === 0
                            ? "(max-width: 768px) 100vw, 45vw"
                            : "(max-width: 768px) 100vw, 28vw"
                        }
                        style={{ objectFit: "cover" }}
                      />
                    ) : (
                      <div className="spaces-grid-placeholder">
                        {space.name}
                      </div>
                    )}
                    {/* Nazwa pomieszczenia pojawia się na hover */}
                    <div className="spaces-grid-caption">{space.name}</div>
                  </div>
                )
              )}
            </div>
          ) : (
            /* Fallback — placeholder gdy brak zdjęć w Sanity */
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.35fr 1fr 1fr",
                gap: 5,
              }}
            >
              {["Gabinet terapii", "Sala grupowa", "Poczekalnia", "Przestrzeń relaksu"].map(
                (name, i) => (
                  <div
                    key={name}
                    style={{
                      gridRow: i === 0 ? "span 2" : undefined,
                      gridColumn: i === 3 ? "span 2" : undefined,
                      minHeight: i === 0 ? 540 : 260,
                      background:
                        "linear-gradient(155deg, var(--purple-pale) 0%, var(--fog) 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.73rem",
                      letterSpacing: "0.09em",
                      textTransform: "uppercase",
                      color: "var(--stone)",
                    }}
                  >
                    {name}
                  </div>
                )
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── BLOG ────────────────────────────────────────────────────────────── */}
      {latestPosts?.length > 0 && (
        <section className="cv-auto section-responsive" style={{ padding: "6rem 3rem", background: "var(--cream)" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                marginBottom: "3rem",
              }}
            >
              <div>
                <p className="label-purple" style={{ marginBottom: "0.6rem" }}>Blog</p>
                <h2 className="heading-lg">Wiedza i refleksje</h2>
              </div>
              <Link href="/blog" className="btn-ghost">Wszystkie wpisy →</Link>
            </div>

            <div className="blog-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "1.2rem" }}>
              {latestPosts.map(
                (
                  post: {
                    _id: string;
                    title: string;
                    slug: { current: string };
                    publishedAt?: string;
                    category?: string;
                    excerpt?: string;
                  },
                  i: number
                ) => (
                  <Link
                    key={post._id}
                    href={`/blog/${post.slug.current}`}
                    className="blog-card-hover"
                    style={{
                      background: i === 0 ? "var(--ink)" : "var(--white)",
                      padding: "2rem",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.75rem",
                    }}
                  >
                    {post.category ? (
                      <span
                        style={{
                          fontSize: "0.64rem",
                          letterSpacing: "0.15em",
                          textTransform: "uppercase",
                          color: i === 0 ? "var(--amber)" : "var(--purple)",
                        }}
                      >
                        {post.category}
                      </span>
                    ) : null}
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 400,
                        fontSize: i === 0 ? "1.7rem" : "1.2rem",
                        lineHeight: 1.25,
                        color: i === 0 ? "white" : "var(--ink)",
                      }}
                    >
                      {post.title}
                    </h3>
                    {post.excerpt && i === 0 ? (
                      <p style={{ fontSize: "0.86rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>
                        {post.excerpt}
                      </p>
                    ) : null}
                    <div
                      style={{
                        marginTop: "auto",
                        fontSize: "0.7rem",
                        color: i === 0 ? "rgba(255,255,255,0.28)" : "var(--stone)",
                      }}
                    >
                      {post.publishedAt
                        ? new Date(post.publishedAt).toLocaleDateString("pl-PL", {
                            day: "numeric", month: "long", year: "numeric",
                          })
                        : ""}
                    </div>
                  </Link>
                )
              )}
            </div>
          </div>
        </section>
      )}

      {/* ── NADCHODZĄCE WYDARZENIA ──────────────────────────────────────────── */}
      {upcomingEvents?.length > 0 && (
        <section className="cv-auto section-responsive" style={{ padding: "6rem 3rem", background: "var(--white)" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                marginBottom: "2.5rem",
              }}
            >
              <div>
                <p className="label" style={{ marginBottom: "0.6rem" }}>Kalendarium</p>
                <h2 className="heading-lg">Nadchodzące wydarzenia</h2>
              </div>
              <Link href="/wydarzenia" className="btn-ghost">Pełne kalendarium →</Link>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {upcomingEvents.map(
                (event: {
                  _id: string;
                  title: string;
                  slug: { current: string };
                  type?: string;
                  startDate: string;
                  location?: string;
                  price?: string;
                  registrationLink?: string;
                  registrationEmail?: string;
                }) => {
                  const typeColors: Record<string, string> = {
                    warsztat: "var(--purple)",
                    grupa: "#5b7fa6",
                    webinar: "#5a9e6f",
                    kurs: "var(--amber)",
                    przerwa: "var(--stone)",
                    inne: "var(--ink-soft)",
                  };
                  const typeNames: Record<string, string> = {
                    warsztat: "Warsztat",
                    grupa: "Grupa",
                    webinar: "Webinar",
                    kurs: "Kurs",
                    przerwa: "Przerwa",
                    inne: "Wydarzenie",
                  };
                  const reg = event.registrationLink ?? (event.registrationEmail ? `mailto:${event.registrationEmail}` : null);
                  return (
                    <div
                      key={event._id}
                      className="event-card"
                      style={{
                        background: "var(--cream)",
                        padding: "1.25rem 1.75rem",
                        display: "grid",
                        gridTemplateColumns: "1fr auto",
                        gap: "1.5rem",
                        alignItems: "center",
                      }}
                    >
                      <div style={{ display: "flex", gap: "1.5rem", alignItems: "center", flexWrap: "wrap" }}>
                        <span
                          style={{
                            fontSize: "0.6rem",
                            letterSpacing: "0.14em",
                            textTransform: "uppercase",
                            fontWeight: 500,
                            color: typeColors[event.type ?? "inne"] ?? "var(--ink-soft)",
                            minWidth: 60,
                          }}
                        >
                          {typeNames[event.type ?? "inne"] ?? "Wydarzenie"}
                        </span>
                        <Link
                          href={`/wydarzenia/${event.slug.current}`}
                          style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "1.1rem",
                            fontWeight: 400,
                            color: "var(--ink)",
                          }}
                        >
                          {event.title}
                        </Link>
                        <span style={{ fontSize: "0.8rem", color: "var(--stone)" }}>
                          🗓{" "}
                          {new Date(event.startDate).toLocaleDateString("pl-PL", {
                            weekday: "short",
                            day: "numeric",
                            month: "long",
                          })}
                          {", godz. "}
                          {new Date(event.startDate).toLocaleTimeString("pl-PL", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                      <div style={{ display: "flex", gap: "1.25rem", alignItems: "center" }}>
                        {event.price ? (
                          <span style={{ fontFamily: "var(--font-display)", fontSize: "1rem", color: "var(--ink-soft)", whiteSpace: "nowrap" }}>
                            {event.price}
                          </span>
                        ) : null}
                        {reg ? (
                          <a
                            href={reg}
                            target={event.registrationLink ? "_blank" : undefined}
                            rel={event.registrationLink ? "noopener noreferrer" : undefined}
                            className="event-register-btn"
                          >
                            Zapisz się →
                          </a>
                        ) : null}
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </div>
        </section>
      )}

      {/* ── OPINIE PACJENTÓW ─────────────────────────────────────────────────── */}
      {/* Układ editorial: duży cytat (lewa) + 4 mini-karty (prawa).
          Jasne tło — ciepłe, nie agresywne. Inspirowane przebudzenieClaude.html. */}
      {testimonials?.length > 0 && (
        <section className="cv-auto section-responsive" style={{ padding: "7rem 3rem", background: "var(--cream)" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            {/* Nagłówek sekcji */}
            <div style={{ marginBottom: "4rem" }}>
              <p className="label-purple" style={{ marginBottom: "0.6rem", display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <span style={{ display: "inline-block", width: 18, height: 1, background: "var(--purple-mid)", opacity: 0.65 }} />
                Co mówią pacjenci
              </p>
              <h2 className="heading-lg">
                Słowa, które{" "}
                <em style={{ fontStyle: "italic", color: "var(--amber)" }}>nas poruszają</em>
              </h2>
            </div>

            {/* Layout: 1fr (duży cytat) + 1.4fr (mini karty) */}
            <div
              className="testimonials-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1.4fr",
                gap: "5rem",
                alignItems: "start",
              }}
            >
              {/* LEWA — wyróżniony duży cytat */}
              {testimonials[0] && (() => {
                const t = testimonials[0];
                const initials =
                  t.authorInitials ||
                  t.authorName
                    .split(" ")
                    .map((w: string) => w[0])
                    .join("")
                    .substring(0, 2)
                    .toUpperCase();
                const sourceLabel =
                  t.source === "znanyLekarz" ? "ZnanyLekarz" : t.source === "google" ? "Google" : "Opinia bezpośrednia";
                return (
                  <div>
                    {/* Duży dekoracyjny cudzysłów */}
                    <blockquote
                      style={{
                        fontFamily: "var(--font-display)",
                        fontStyle: "italic",
                        fontWeight: 300,
                        fontSize: "clamp(1.35rem, 2.2vw, 1.85rem)",
                        lineHeight: 1.55,
                        color: "var(--ink)",
                        marginBottom: "1.75rem",
                        position: "relative",
                        paddingLeft: "1.8rem",
                      }}
                    >
                      {/* Wielki cudzysłów ozdobny */}
                      <span
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          left: 0,
                          top: "-0.5rem",
                          fontFamily: "var(--font-display)",
                          fontSize: "3.5rem",
                          color: "var(--amber-light)",
                          lineHeight: 1,
                          opacity: 0.6,
                        }}
                      >
                        "
                      </span>
                      {t.text}
                    </blockquote>

                    {/* Autor */}
                    <div style={{ display: "flex", alignItems: "center", gap: "0.9rem", paddingLeft: "1.8rem" }}>
                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: "50%",
                          background: "var(--stone)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: "var(--font-display)",
                          fontSize: "0.78rem",
                          fontStyle: "italic",
                          color: "var(--cream)",
                          flexShrink: 0,
                        }}
                      >
                        {initials}
                      </div>
                      <div>
                        <div style={{ fontSize: "0.84rem", fontWeight: 500, color: "var(--ink)", letterSpacing: "0.04em" }}>
                          {t.authorName}
                        </div>
                        <div style={{ fontSize: "0.68rem", color: "var(--stone)", letterSpacing: "0.08em", marginTop: "0.1rem" }}>
                          {sourceLabel}
                          {t.specialistName ? ` · ${t.specialistName}` : ""}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* PRAWA — mini karty pozostałych opinii */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
                {testimonials.slice(1, 5).map(
                  (t: {
                    _id: string;
                    text: string;
                    authorName: string;
                    authorInitials?: string;
                    rating: number;
                    source: string;
                    specialistName?: string;
                  }) => {
                    const stars = "★".repeat(Math.min(t.rating ?? 5, 5));
                    const sourceLabel =
                      t.source === "znanyLekarz" ? "ZnanyLekarz" : t.source === "google" ? "Google" : "";
                    return (
                      <div key={t._id} className="mini-testimonial">
                        <p
                          style={{
                            fontFamily: "var(--font-display)",
                            fontStyle: "italic",
                            fontWeight: 300,
                            fontSize: "0.93rem",
                            color: "var(--ink-soft)",
                            lineHeight: 1.68,
                            marginBottom: "0.9rem",
                          }}
                        >
                          {t.text}
                        </p>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div>
                            <span style={{ fontSize: "0.8rem", fontWeight: 500, color: "var(--ink)", letterSpacing: "0.03em" }}>
                              {t.authorName}
                            </span>
                            {sourceLabel ? (
                              <span style={{ fontSize: "0.65rem", color: "var(--stone)", marginLeft: "0.5rem", letterSpacing: "0.07em" }}>
                                · {sourceLabel}
                              </span>
                            ) : null}
                          </div>
                          <span style={{ color: "var(--amber)", fontSize: "0.78rem", letterSpacing: "0.06em" }}>
                            {stars}
                          </span>
                        </div>
                      </div>
                    );
                  }
                )}

                {/* Link ZnanyLekarz */}
                <div style={{ paddingTop: "0.5rem" }}>
                  <a
                    href="https://www.znanylekarz.pl/placowki/przebudzenie-centrum-psychoterapii-i-wsparcia-pedagogicznego"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                  >
                    Wszystkie opinie na ZnanyLekarz →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── AKTUALNOŚCI ──────────────────────────────────────────────────────── */}
      {latestNews?.length > 0 && (
        <section className="cv-auto section-responsive" style={{ padding: "6rem 3rem", background: "var(--cream)" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                marginBottom: "2.5rem",
              }}
            >
              <div>
                <p className="label" style={{ marginBottom: "0.6rem" }}>Z centrum</p>
                <h2 className="heading-lg">Aktualności</h2>
              </div>
              <Link href="/aktualnosci" className="btn-ghost">Wszystkie aktualności →</Link>
            </div>

            <div className="news-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.2rem" }}>
              {latestNews.map(
                (item: {
                  _id: string;
                  title: string;
                  slug: { current: string };
                  publishedAt?: string;
                  category?: string;
                  excerpt?: string;
                }) => (
                  <Link
                    key={item._id}
                    href={`/aktualnosci/${item.slug.current}`}
                    className="news-card"
                    style={{ display: "block", overflow: "hidden" }}
                  >
                    <div style={{ height: 4, background: "var(--purple-light)" }} />
                    <div style={{ padding: "1.5rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.75rem" }}>
                        {item.category ? (
                          <span style={{ fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--purple)", fontWeight: 500 }}>
                            {item.category}
                          </span>
                        ) : null}
                        {item.publishedAt ? (
                          <span style={{ fontSize: "0.7rem", color: "var(--stone)" }}>
                            {new Date(item.publishedAt).toLocaleDateString("pl-PL", { day: "numeric", month: "short" })}
                          </span>
                        ) : null}
                      </div>
                      <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", fontWeight: 400, lineHeight: 1.3, color: "var(--ink)", marginBottom: "0.6rem" }}>
                        {item.title}
                      </h3>
                      {item.excerpt ? (
                        <p style={{ fontSize: "0.83rem", color: "var(--stone)", lineHeight: 1.6 }}>
                          {item.excerpt}
                        </p>
                      ) : null}
                    </div>
                  </Link>
                )
              )}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA REZERWACJA ───────────────────────────────────────────────── */}
      {/* Ciemne tło var(--ink) z delikatnym fioletowym blaskiem — nie tak agresywne
          jak solid purple, zachowuje elegancki charakter marki. */}
      <section
        style={{
          padding: "6rem 3rem",
          background: "var(--ink)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtelny fioletowy blask w tle — nie dominuje */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse at 65% 50%, rgba(116,67,151,0.18), transparent 58%)",
            pointerEvents: "none",
          }}
        />
        {/* Dekoracyjne kółka w tle */}
        <div style={{ position: "absolute", bottom: -40, right: -40, width: 260, height: 260, borderRadius: "50%", border: "1px solid rgba(116,67,151,0.18)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -18, right: -18, width: 180, height: 180, borderRadius: "50%", border: "1px solid rgba(116,67,151,0.1)", pointerEvents: "none" }} />

        <div
          className="cta-grid"
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr",
            gap: "5rem",
            alignItems: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div>
            <p className="label" style={{ color: "var(--purple-mid)", marginBottom: "0.75rem", display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <span style={{ display: "inline-block", width: 18, height: 1, background: "var(--purple-mid)", opacity: 0.65 }} />
              Zrób pierwszy krok
            </p>
            <h2 className="heading-lg" style={{ color: "white", marginBottom: "1.25rem" }}>
              Twoje miejsce na{" "}
              <em style={{ fontStyle: "italic", color: "var(--amber-light)" }}>
                przebudzenie
              </em>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.52)", fontSize: "1rem", lineHeight: 1.75, maxWidth: 440 }}>
              Umówienie wizyty zajmuje mniej niż minutę. Wybierz specjalistę
              i termin — jesteśmy tu dla Ciebie, bez oceniania i bez kolejek.
            </p>
          </div>

          <div
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.09)",
              borderRadius: "3px",
              padding: "2.5rem",
              color: "white",
            }}
          >
            <p style={{ fontSize: "0.64rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--purple-mid)", marginBottom: "1rem" }}>
              Kontakt
            </p>
            <a
              href="tel:+48575072425"
              style={{ fontFamily: "var(--font-display)", fontSize: "1.75rem", fontWeight: 400, color: "var(--amber-light)", display: "block", marginBottom: "0.35rem", textDecoration: "none" }}
            >
              +48 575 072 425
            </a>
            <span style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.35)", display: "block", marginBottom: "1.5rem" }}>
              Pon – Pt: 9:00 – 21:00
            </span>
            <div style={{ width: "100%", height: 1, background: "rgba(255,255,255,0.09)", marginBottom: "1.5rem" }} />
            <a
              href="mailto:przebudzenie.kontakt@gmail.com"
              style={{ fontSize: "0.84rem", color: "rgba(255,255,255,0.55)", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.45rem", marginBottom: "1.5rem" }}
            >
              ✉ przebudzenie.kontakt@gmail.com
            </a>
            <Link
              href="/kontakt"
              className="btn"
              style={{ background: "var(--purple)", color: "white", width: "100%", justifyContent: "center" }}
            >
              Umów wizytę online
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
