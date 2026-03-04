import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getNews } from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/client";

export const metadata: Metadata = {
  title: "Aktualności",
  description:
    "Bieżące informacje z Centrum Przebudzenie — nowi specjaliści, nowe usługi, zmiany w ofercie i komunikaty dla naszych pacjentów.",
};

const categoryLabels: Record<string, string> = {
  "nowy-specjalista": "Nowy specjalista",
  "nowa-usluga": "Nowa usługa",
  "zmiana-oferty": "Zmiana w ofercie",
  komunikat: "Komunikat",
  wyróznienie: "Wyróżnienie",
  inne: "Aktualność",
};

export default async function AktualnosciPage() {
  const news = await getNews();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="label-purple" style={{ marginBottom: "1rem" }}>
            Aktualności
          </p>
          <h1
            className="heading-xl"
            style={{ maxWidth: 560, marginBottom: "1.5rem" }}
          >
            Co słychać w centrum.
          </h1>
          <p
            style={{
              fontSize: "1.05rem",
              color: "var(--ink-soft)",
              maxWidth: 440,
              lineHeight: 1.75,
            }}
          >
            Nowi specjaliści, zmiany w ofercie, ważne komunikaty — tu znajdziesz
            wszystko co wydarzyło się ostatnio u nas.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {news?.length > 0 ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {news.map(
                (item: {
                  _id: string;
                  title: string;
                  slug: { current: string };
                  publishedAt?: string;
                  category?: string;
                  excerpt?: string;
                  featuredImage?: unknown;
                  pinned?: boolean;
                }) => (
                  <Link
                    key={item._id}
                    href={`/aktualnosci/${item.slug.current}`}
                    className="news-card"
                    style={{ display: "block", overflow: "hidden" }}
                  >
                    {/* Obraz */}
                    {item.featuredImage ? (
                      <div
                        style={{
                          height: 200,
                          overflow: "hidden",
                          position: "relative",
                        }}
                      >
                        <Image
                          src={urlFor(item.featuredImage).width(640).height(400).url()}
                          alt={item.title}
                          fill
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                    ) : (
                      <div
                        style={{
                          height: 6,
                          background: item.pinned
                            ? "var(--purple)"
                            : "var(--purple-light)",
                        }}
                      />
                    )}

                    <div style={{ padding: "1.5rem" }}>
                      {/* Górny pasek: kategoria + data */}
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: "0.75rem",
                        }}
                      >
                        {item.category && (
                          <span
                            style={{
                              fontSize: "0.62rem",
                              letterSpacing: "0.15em",
                              textTransform: "uppercase",
                              color: "var(--purple)",
                              fontWeight: 500,
                            }}
                          >
                            {item.pinned ? "📌 " : ""}
                            {categoryLabels[item.category] ?? item.category}
                          </span>
                        )}
                        {item.publishedAt && (
                          <span
                            style={{ fontSize: "0.7rem", color: "var(--stone)" }}
                          >
                            {new Date(item.publishedAt).toLocaleDateString(
                              "pl-PL",
                              {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              }
                            )}
                          </span>
                        )}
                      </div>

                      <h2
                        className="heading-md"
                        style={{
                          fontSize: "1.2rem",
                          marginBottom: "0.65rem",
                          color: "var(--ink)",
                        }}
                      >
                        {item.title}
                      </h2>

                      {item.excerpt && (
                        <p
                          style={{
                            fontSize: "0.85rem",
                            color: "var(--stone)",
                            lineHeight: 1.65,
                          }}
                        >
                          {item.excerpt}
                        </p>
                      )}

                      <div
                        style={{
                          marginTop: "1.25rem",
                          fontSize: "0.75rem",
                          color: "var(--purple)",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          fontWeight: 500,
                        }}
                      >
                        Czytaj dalej →
                      </div>
                    </div>
                  </Link>
                )
              )}
            </div>
          ) : (
            <div
              style={{
                padding: "4rem 0",
                textAlign: "center",
                color: "var(--stone)",
                fontSize: "0.9rem",
              }}
            >
              Brak aktualności. Dodaj pierwszą w{" "}
              <a href="/studio" style={{ color: "var(--purple)" }}>
                Sanity Studio
              </a>{" "}
              → Aktualności.
            </div>
          )}
        </div>
      </section>
    </>
  );
}
