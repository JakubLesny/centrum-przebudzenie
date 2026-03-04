import type { Metadata } from "next";
import Link from "next/link";
import { getUpcomingEvents, getPastEvents } from "@/lib/sanity/queries";

export const metadata: Metadata = {
  title: "Wydarzenia",
  description:
    "Nadchodzące warsztaty, grupy terapeutyczne, webinary i kursy w Centrum Przebudzenie Katowice. Sprawdź terminy i zapisz się.",
};

const typeLabels: Record<string, { label: string; color: string }> = {
  warsztat:  { label: "Warsztat",           color: "var(--purple)" },
  grupa:     { label: "Grupa terapeutyczna", color: "#5b7fa6" },
  webinar:   { label: "Webinar",            color: "#5a9e6f" },
  kurs:      { label: "Kurs",               color: "var(--amber)" },
  przerwa:   { label: "Przerwa",            color: "var(--stone)" },
  inne:      { label: "Wydarzenie",         color: "var(--ink-soft)" },
};

const locationLabels: Record<string, string> = {
  stacjonarnie: "📍 Katowice, ul. Dobrego Urobku 13",
  online:       "💻 Online",
  hybrydowo:    "🔀 Hybrydowo",
};

function formatEventDate(startDate: string, endDate?: string) {
  const start = new Date(startDate);
  const dateStr = start.toLocaleDateString("pl-PL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const timeStr = start.toLocaleTimeString("pl-PL", {
    hour: "2-digit",
    minute: "2-digit",
  });

  if (endDate) {
    const end = new Date(endDate);
    const endDateStr = end.toLocaleDateString("pl-PL", {
      day: "numeric",
      month: "long",
    });
    return `${dateStr}, ${timeStr} — ${endDateStr}`;
  }
  return `${dateStr}, godz. ${timeStr}`;
}

type Event = {
  _id: string;
  title: string;
  slug: { current: string };
  type?: string;
  startDate: string;
  endDate?: string;
  location?: string;
  price?: string;
  registrationLink?: string;
  registrationEmail?: string;
  conductorName?: string;
};

function EventCard({ event }: { event: Event }) {
  const typeInfo = typeLabels[event.type ?? "inne"] ?? typeLabels.inne;
  const registrationHref =
    event.registrationLink ?? (event.registrationEmail ? `mailto:${event.registrationEmail}` : null);

  return (
    <div
      className="event-card"
      style={{
        padding: "1.5rem 1.75rem",
        marginBottom: "0.75rem",
        background: "var(--white)",
        display: "grid",
        gridTemplateColumns: "1fr auto",
        gap: "1rem",
        alignItems: "start",
      }}
    >
      <div>
        {/* Typ + lokalizacja */}
        <div
          style={{
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
            marginBottom: "0.6rem",
          }}
        >
          <span
            style={{
              fontSize: "0.62rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontWeight: 500,
              color: typeInfo.color,
            }}
          >
            {typeInfo.label}
          </span>
          {event.location && (
            <span style={{ fontSize: "0.75rem", color: "var(--stone)" }}>
              {locationLabels[event.location] ?? event.location}
            </span>
          )}
        </div>

        {/* Tytuł */}
        <Link href={`/wydarzenia/${event.slug.current}`}>
          <h3
            className="heading-md"
            style={{
              fontSize: "1.2rem",
              color: "var(--ink)",
              marginBottom: "0.5rem",
            }}
          >
            {event.title}
          </h3>
        </Link>

        {/* Data */}
        <p style={{ fontSize: "0.82rem", color: "var(--ink-soft)", marginBottom: "0.4rem" }}>
          🗓 {formatEventDate(event.startDate, event.endDate)}
        </p>

        {/* Prowadzący */}
        {event.conductorName && (
          <p style={{ fontSize: "0.78rem", color: "var(--stone)" }}>
            Prowadzi: {event.conductorName}
          </p>
        )}
      </div>

      {/* Prawa kolumna: cena + CTA */}
      <div style={{ textAlign: "right", flexShrink: 0 }}>
        {event.price && (
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.1rem",
              fontWeight: 400,
              color: "var(--ink)",
              marginBottom: "0.75rem",
              whiteSpace: "nowrap",
            }}
          >
            {event.price}
          </p>
        )}
        {registrationHref && (
          <a
            href={registrationHref}
            target={event.registrationLink ? "_blank" : undefined}
            rel={event.registrationLink ? "noopener noreferrer" : undefined}
            className="event-register-btn"
          >
            Zapisz się →
          </a>
        )}
        {!registrationHref && (
          <Link
            href={`/wydarzenia/${event.slug.current}`}
            className="event-register-btn"
          >
            Szczegóły →
          </Link>
        )}
      </div>
    </div>
  );
}

export default async function WydarzeniaPage() {
  const [upcoming, past] = await Promise.all([
    getUpcomingEvents(),
    getPastEvents(),
  ]);

  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <p className="label-purple" style={{ marginBottom: "1rem" }}>
            Kalendarium
          </p>
          <h1
            className="heading-xl"
            style={{ maxWidth: 560, marginBottom: "1.5rem" }}
          >
            Nadchodzące wydarzenia.
          </h1>
          <p
            style={{
              fontSize: "1.05rem",
              color: "var(--ink-soft)",
              maxWidth: 480,
              lineHeight: 1.75,
            }}
          >
            Warsztaty, grupy terapeutyczne, webinary i kursy. Dołącz do nas —
            miejsca są ograniczone.
          </p>
        </div>
      </section>

      {/* Nadchodzące */}
      <section className="section">
        <div className="container">
          {upcoming?.length > 0 ? (
            <>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: "2rem",
                }}
              >
                <h2 className="heading-lg" style={{ fontSize: "1.6rem" }}>
                  Najbliższe terminy
                </h2>
                <span style={{ fontSize: "0.78rem", color: "var(--stone)" }}>
                  {upcoming.length} {upcoming.length === 1 ? "wydarzenie" : "wydarzeń"}
                </span>
              </div>
              <div>
                {upcoming.map((event: Event) => (
                  <EventCard key={event._id} event={event} />
                ))}
              </div>
            </>
          ) : (
            <div
              style={{
                padding: "5rem 0",
                textAlign: "center",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.8rem",
                  fontWeight: 300,
                  color: "var(--ink-soft)",
                  marginBottom: "1rem",
                }}
              >
                Brak zaplanowanych wydarzeń.
              </p>
              <p style={{ fontSize: "0.9rem", color: "var(--stone)" }}>
                Sprawdź wkrótce — nowe terminy dodajemy regularnie.
              </p>
              {/* Wskazówka dla admina */}
              <p
                style={{
                  marginTop: "2rem",
                  fontSize: "0.8rem",
                  color: "var(--stone)",
                }}
              >
                <a href="/studio" style={{ color: "var(--purple)" }}>
                  Sanity Studio
                </a>{" "}
                → Wydarzenie → dodaj pierwsze.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Archiwum — tylko jeśli jest */}
      {past?.length > 0 && (
        <section
          style={{
            padding: "4rem 0 6rem",
            background: "var(--cream)",
            borderTop: "1px solid var(--fog)",
          }}
        >
          <div className="container">
            <h2
              className="heading-lg"
              style={{
                fontSize: "1.3rem",
                color: "var(--stone)",
                marginBottom: "2rem",
              }}
            >
              Archiwum wydarzeń
            </h2>
            <div>
              {past.map((event: Event) => (
                <div
                  key={event._id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "1rem 0",
                    borderBottom: "1px solid var(--fog)",
                    opacity: 0.6,
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: "0.62rem",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "var(--stone)",
                        marginRight: "0.75rem",
                      }}
                    >
                      {typeLabels[event.type ?? "inne"]?.label}
                    </span>
                    <span style={{ fontSize: "0.95rem", color: "var(--ink-soft)" }}>
                      {event.title}
                    </span>
                  </div>
                  <span style={{ fontSize: "0.78rem", color: "var(--stone)", whiteSpace: "nowrap" }}>
                    {new Date(event.startDate).toLocaleDateString("pl-PL", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
