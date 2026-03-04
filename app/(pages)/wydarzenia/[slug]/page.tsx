import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PortableText } from "@portabletext/react";
import { getEventBySlug, getAllEventSlugs } from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/client";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getAllEventSlugs();
  return slugs.map((s: { slug: string }) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return { title: "Nie znaleziono" };
  return {
    title: event.title,
    description: `${event.type ?? "Wydarzenie"} w Centrum Przebudzenie Katowice. ${
      event.startDate
        ? new Date(event.startDate).toLocaleDateString("pl-PL", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })
        : ""
    }`,
  };
}

const typeLabels: Record<string, string> = {
  warsztat: "Warsztat",
  grupa: "Grupa terapeutyczna",
  webinar: "Webinar",
  kurs: "Kurs",
  przerwa: "Przerwa / zmiana godzin",
  inne: "Wydarzenie",
};

const locationLabels: Record<string, string> = {
  stacjonarnie: "📍 Stacjonarnie — ul. Dobrego Urobku 13, Katowice",
  online: "💻 Online (Zoom / Teams)",
  hybrydowo: "🔀 Hybrydowo",
};

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  const isPast = event.startDate && new Date(event.startDate) < new Date();
  const registrationHref =
    event.registrationLink ??
    (event.registrationEmail ? `mailto:${event.registrationEmail}` : null);

  return (
    <>
      {/* Hero */}
      <section
        style={{
          paddingTop: "9rem",
          paddingBottom: "4rem",
          background: isPast ? "var(--cream)" : "var(--ink)",
          color: isPast ? "var(--ink)" : "var(--white)",
          borderBottom: "1px solid var(--fog)",
        }}
      >
        <div className="container" style={{ maxWidth: 900 }}>
          <Link
            href="/wydarzenia"
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              marginBottom: "2rem",
              color: isPast ? "var(--stone)" : "rgba(255,255,255,0.5)",
            }}
          >
            ← Kalendarium
          </Link>

          {/* Typ */}
          <div style={{ marginBottom: "1rem" }}>
            <span
              style={{
                fontSize: "0.62rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                fontWeight: 500,
                color: isPast ? "var(--purple-mid)" : "var(--purple-light)",
              }}
            >
              {typeLabels[event.type] ?? "Wydarzenie"}
              {isPast && " — archiwalne"}
            </span>
          </div>

          <h1
            className="heading-xl"
            style={{ marginBottom: "2rem", maxWidth: 720 }}
          >
            {event.title}
          </h1>

          {/* Kluczowe info — siatka */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "1.5rem",
              borderTop: `1px solid ${isPast ? "var(--fog)" : "rgba(255,255,255,0.15)"}`,
              paddingTop: "2rem",
            }}
          >
            {event.startDate && (
              <div>
                <p
                  style={{
                    fontSize: "0.62rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    opacity: 0.5,
                    marginBottom: "0.4rem",
                  }}
                >
                  Data
                </p>
                <p style={{ fontSize: "0.95rem", fontWeight: 400 }}>
                  {new Date(event.startDate).toLocaleDateString("pl-PL", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
                <p style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.2rem" }}>
                  godz.{" "}
                  {new Date(event.startDate).toLocaleTimeString("pl-PL", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                  {event.endDate &&
                    ` — ${new Date(event.endDate).toLocaleTimeString("pl-PL", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}`}
                </p>
                {event.isRecurring && (
                  <p style={{ fontSize: "0.75rem", opacity: 0.6, marginTop: "0.3rem" }}>
                    🔁 Wydarzenie cykliczne
                  </p>
                )}
              </div>
            )}

            {event.location && (
              <div>
                <p
                  style={{
                    fontSize: "0.62rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    opacity: 0.5,
                    marginBottom: "0.4rem",
                  }}
                >
                  Miejsce
                </p>
                <p style={{ fontSize: "0.92rem" }}>
                  {locationLabels[event.location] ?? event.location}
                </p>
              </div>
            )}

            {event.price && (
              <div>
                <p
                  style={{
                    fontSize: "0.62rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    opacity: 0.5,
                    marginBottom: "0.4rem",
                  }}
                >
                  Koszt
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.3rem",
                    fontWeight: 300,
                  }}
                >
                  {event.price}
                </p>
              </div>
            )}

            {event.capacity && (
              <div>
                <p
                  style={{
                    fontSize: "0.62rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    opacity: 0.5,
                    marginBottom: "0.4rem",
                  }}
                >
                  Liczba miejsc
                </p>
                <p style={{ fontSize: "0.95rem" }}>{event.capacity} osób</p>
              </div>
            )}

            {event.conductorName && (
              <div>
                <p
                  style={{
                    fontSize: "0.62rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    opacity: 0.5,
                    marginBottom: "0.4rem",
                  }}
                >
                  Prowadzi
                </p>
                <p style={{ fontSize: "0.95rem" }}>{event.conductorName}</p>
                {event.conductorRole && (
                  <p style={{ fontSize: "0.78rem", opacity: 0.6 }}>
                    {event.conductorRole}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Zdjęcie */}
      {event.image && (
        <div
          style={{
            maxWidth: 900,
            margin: "3rem auto 0",
            padding: "0 3rem",
          }}
        >
          <div
            style={{
              position: "relative",
              height: 400,
              borderRadius: 4,
              overflow: "hidden",
            }}
          >
            <Image
              src={urlFor(event.image).width(1200).height(800).url()}
              alt={event.title}
              fill
              style={{ objectFit: "cover" }}
              priority
            />
          </div>
        </div>
      )}

      {/* Opis */}
      <div
        style={{
          maxWidth: 760,
          margin: "3.5rem auto",
          padding: "0 3rem",
        }}
      >
        {event.description && (
          <div className="prose" style={{ marginBottom: "3rem" }}>
            <PortableText value={event.description} />
          </div>
        )}

        {/* CTA zapisy */}
        {!isPast && registrationHref && (
          <div
            style={{
              background: "var(--purple-pale)",
              border: "1px solid var(--purple-light)",
              borderRadius: 4,
              padding: "2rem 2.5rem",
              marginBottom: "3rem",
            }}
          >
            <h3
              className="heading-md"
              style={{ fontSize: "1.3rem", marginBottom: "0.75rem" }}
            >
              Zarezerwuj miejsce
            </h3>
            <p
              style={{
                fontSize: "0.9rem",
                color: "var(--ink-soft)",
                marginBottom: "1.5rem",
                lineHeight: 1.7,
              }}
            >
              {event.capacity
                ? `Liczba miejsc ograniczona — ${event.capacity} osób.`
                : "Liczba miejsc ograniczona."}{" "}
              Nie zwlekaj z zapisem.
            </p>
            <a
              href={registrationHref}
              target={event.registrationLink ? "_blank" : undefined}
              rel={event.registrationLink ? "noopener noreferrer" : undefined}
              className="btn btn-dark"
            >
              Zapisuję się →
            </a>
          </div>
        )}

        {/* Powrót */}
        <div
          style={{
            paddingTop: "2rem",
            borderTop: "1px solid var(--fog)",
            marginBottom: "4rem",
          }}
        >
          <Link href="/wydarzenia" className="btn-ghost btn">
            ← Wróć do kalendarza
          </Link>
        </div>
      </div>
    </>
  );
}
