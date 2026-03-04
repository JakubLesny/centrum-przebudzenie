import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import { getServiceBySlug, getAllServiceSlugs } from "@/lib/sanity/queries";

export async function generateStaticParams() {
  const slugs = await getAllServiceSlugs();
  return slugs.map((s: { slug: string }) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  return { title: service?.title ?? "Usługa" };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) notFound();

  return (
    <>
      <section style={{ padding: "10rem 3rem 4rem", background: "var(--cream)", borderBottom: "1px solid var(--fog)" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <Link href="/oferta" className="btn-ghost" style={{ display: "inline-block", marginBottom: "2rem" }}>
            ← Wróć do oferty
          </Link>
          <h1 className="heading-xl" style={{ marginBottom: "1.5rem" }}>{service.title}</h1>

          {(service.priceRange || service.duration) && (
            <div style={{ display: "flex", gap: "2rem" }}>
              {service.duration && (
                <div>
                  <div className="label" style={{ marginBottom: "0.2rem" }}>Czas trwania</div>
                  <div style={{ fontSize: "1rem", color: "var(--ink)" }}>{service.duration}</div>
                </div>
              )}
              {service.priceRange && (
                <div>
                  <div className="label" style={{ marginBottom: "0.2rem" }}>Cena</div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", color: "var(--purple)" }}>
                    {service.priceRange}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <article style={{ padding: "4rem 3rem 7rem" }}>
        <div className="prose" style={{ maxWidth: 760, margin: "0 auto" }}>
          {service.description ? (
            <PortableText value={service.description} />
          ) : (
            <p style={{ color: "var(--stone)" }}>Dodaj opis w Sanity Studio.</p>
          )}
        </div>
        <div style={{ maxWidth: 760, margin: "3rem auto 0" }}>
          <Link href="/kontakt" className="btn btn-dark" style={{ background: "var(--purple)", color: "white" }}>
            Umów wizytę
          </Link>
        </div>
      </article>
    </>
  );
}
