import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PortableText } from "@portabletext/react";
import { getNewsBySlug, getAllNewsSlugs } from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/client";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getAllNewsSlugs();
  return slugs.map((s: { slug: string }) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = await getNewsBySlug(slug);
  if (!item) return { title: "Nie znaleziono" };
  return {
    title: item.title,
    description: item.excerpt ?? undefined,
  };
}

const categoryLabels: Record<string, string> = {
  "nowy-specjalista": "Nowy specjalista",
  "nowa-usluga": "Nowa usługa",
  "zmiana-oferty": "Zmiana w ofercie",
  komunikat: "Komunikat",
  wyróznienie: "Wyróżnienie",
  inne: "Aktualność",
};

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = await getNewsBySlug(slug);
  if (!item) notFound();

  return (
    <>
      {/* Hero */}
      <section
        style={{
          paddingTop: "9rem",
          paddingBottom: "4rem",
          background: "var(--cream)",
          borderBottom: "1px solid var(--fog)",
        }}
      >
        <div className="container" style={{ maxWidth: 860 }}>
          <Link
            href="/aktualnosci"
            style={{
              fontSize: "0.75rem",
              color: "var(--stone)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              marginBottom: "2rem",
            }}
          >
            ← Aktualności
          </Link>

          <div
            style={{
              display: "flex",
              gap: "1rem",
              alignItems: "center",
              marginBottom: "1.25rem",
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
                {categoryLabels[item.category] ?? item.category}
              </span>
            )}
            {item.publishedAt && (
              <span style={{ fontSize: "0.75rem", color: "var(--stone)" }}>
                {new Date(item.publishedAt).toLocaleDateString("pl-PL", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            )}
          </div>

          <h1
            className="heading-xl"
            style={{ marginBottom: "0", lineHeight: 1.1 }}
          >
            {item.title}
          </h1>
        </div>
      </section>

      {/* Zdjęcie główne */}
      {item.featuredImage && (
        <div
          style={{
            maxWidth: 860,
            margin: "3rem auto 0",
            padding: "0 3rem",
            borderRadius: 4,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "relative",
              height: 420,
              borderRadius: 4,
              overflow: "hidden",
            }}
          >
            <Image
              src={urlFor(item.featuredImage).width(1200).height(840).url()}
              alt={item.title}
              fill
              style={{ objectFit: "cover" }}
              priority
            />
          </div>
        </div>
      )}

      {/* Treść */}
      <article
        style={{
          maxWidth: 760,
          margin: "3.5rem auto 6rem",
          padding: "0 3rem",
        }}
      >
        {item.body && (
          <div className="prose">
            <PortableText value={item.body} />
          </div>
        )}

        {/* Powrót */}
        <div
          style={{
            marginTop: "4rem",
            paddingTop: "2rem",
            borderTop: "1px solid var(--fog)",
          }}
        >
          <Link href="/aktualnosci" className="btn-ghost btn">
            ← Wróć do aktualności
          </Link>
        </div>
      </article>
    </>
  );
}
