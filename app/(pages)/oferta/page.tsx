import type { Metadata } from "next";
import Link from "next/link";
import { getServices } from "@/lib/sanity/queries";

export const metadata: Metadata = {
  title: "Oferta",
  description: "Kompleksowa opieka psychologiczna i psychiatryczna w Katowicach.",
};

const categoryLabels: Record<string, string> = {
  therapy: "Terapia",
  psychiatry: "Psychiatria",
  diagnosis: "Diagnoza",
  workshops: "Warsztaty",
  children: "Dzieci i młodzież",
};

export default async function OfertaPage() {
  const services = await getServices();

  // Grupuj usługi wg kategorii
  const grouped: Record<string, typeof services> = {};
  services?.forEach((s: { category?: string }) => {
    const cat = s.category ?? "other";
    if (!grouped[cat]) grouped[cat] = [];
    grouped[cat].push(s);
  });

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="label-purple" style={{ marginBottom: "1rem" }}>Oferta</p>
          <h1 className="heading-xl" style={{ maxWidth: 620, marginBottom: "1.5rem" }}>
            Znajdź wsparcie,<br />
            <em style={{ fontStyle: "italic" }}>którego szukasz.</em>
          </h1>
          <p style={{ fontSize: "1.05rem", color: "var(--ink-soft)", maxWidth: 480, lineHeight: 1.75 }}>
            Oferujemy kompleksową opiekę psychologiczną i psychiatryczną. Każda forma
            pomocy dobierana jest indywidualnie do potrzeb i sytuacji pacjenta.
          </p>
        </div>
      </section>

      <section style={{ padding: "5rem 3rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          {services?.length > 0 ? (
            // Pogrupowane usługi
            Object.entries(grouped).map(([cat, items]) => (
              <div key={cat} style={{ marginBottom: "4rem" }}>
                <h2 className="heading-md" style={{ marginBottom: "1.5rem", paddingBottom: "0.75rem", borderBottom: "1px solid var(--fog)" }}>
                  {categoryLabels[cat] ?? cat}
                </h2>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  {items.map((service: {
                    _id: string; title: string; shortDescription?: string;
                    slug?: { current: string }; priceRange?: string; duration?: string
                  }) => (
                    <Link
                      key={service._id}
                      href={`/oferta/${service.slug?.current ?? ""}`}
                      className="oferta-row"
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 120px 80px",
                        gap: "2rem",
                        alignItems: "center",
                        padding: "1.75rem 1rem",
                        borderBottom: "1px solid var(--fog)",
                      }}
                    >
                      <div>
                        <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", fontWeight: 400, marginBottom: "0.4rem" }}>
                          {service.title}
                        </h3>
                        <p style={{ fontSize: "0.86rem", color: "var(--stone)", lineHeight: 1.65 }}>
                          {service.shortDescription}
                        </p>
                      </div>
                      <div style={{ fontSize: "0.82rem", color: "var(--stone)" }}>
                        {service.duration}
                      </div>
                      <div style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", color: "var(--purple)", textAlign: "right" }}>
                        {service.priceRange}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))
          ) : (
            // Placeholder
            <div>
              <p style={{ color: "var(--stone)", marginBottom: "2rem" }}>
                Dodaj usługi w{" "}
                <a href="/studio" style={{ color: "var(--purple)" }}>Sanity Studio</a>{" "}
                → Usługi.
              </p>
              {/* Przykładowe usługi jako placeholder */}
              {[
                { title: "Psychoterapia indywidualna", desc: "Praca z doświadczonym terapeutą jeden na jeden.", price: "150–200 zł", time: "50 min" },
                { title: "Konsultacja psychiatryczna", desc: "Diagnostyka i leczenie farmakologiczne.", price: "250–350 zł", time: "60 min" },
                { title: "Diagnoza ADHD", desc: "Kompleksowa diagnoza dla dzieci i dorosłych.", price: "Na życzenie", time: "3–4 spotkania" },
                { title: "Psychoterapia dzieci i młodzieży", desc: "Wsparcie terapeutyczne dla młodszych pacjentów.", price: "150–200 zł", time: "50 min" },
                { title: "MBSR — Mindfulness", desc: "8-tygodniowy program redukcji stresu.", price: "Grupa", time: "8 tygodni" },
              ].map((item) => (
                <div key={item.title} style={{
                  display: "grid", gridTemplateColumns: "1fr 120px 120px",
                  gap: "2rem", alignItems: "center",
                  padding: "1.75rem 1rem", borderBottom: "1px solid var(--fog)",
                }}>
                  <div>
                    <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", fontWeight: 400, marginBottom: "0.4rem" }}>{item.title}</h3>
                    <p style={{ fontSize: "0.86rem", color: "var(--stone)" }}>{item.desc}</p>
                  </div>
                  <div style={{ fontSize: "0.82rem", color: "var(--stone)" }}>{item.time}</div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", color: "var(--purple)", textAlign: "right" }}>{item.price}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
