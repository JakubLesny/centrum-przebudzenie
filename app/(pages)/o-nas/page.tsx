import type { Metadata } from "next";
import Image from "next/image";
import { getTeamMembers } from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/client";

export const metadata: Metadata = {
  title: "O nas",
  description:
    "Poznaj zespół Centrum Przebudzenie — psychologów, psychoterapeutów i psychiatrów z Katowic.",
};

export default async function ONasPage() {
  const teamMembers = await getTeamMembers();

  return (
    <>
      {/* HERO STRONY */}
      <section className="page-hero">
        <div className="container">
          <p className="label-purple" style={{ marginBottom: "1rem" }}>O nas</p>
          <h1 className="heading-xl" style={{ maxWidth: 680, marginBottom: "1.5rem" }}>
            Centrum Przebudzenie —<br />
            <em style={{ fontStyle: "italic" }}>miejsce, które zaczyna się od odwagi.</em>
          </h1>
          <p style={{ fontSize: "1.05rem", color: "var(--ink-soft)", maxWidth: 540, lineHeight: 1.75 }}>
            Przebudzenie to nie tylko nazwa. To filozofia, którą wyznajemy każdego
            dnia: że każdy człowiek ma w sobie zasoby, żeby żyć pełniej.
          </p>
        </div>
      </section>

      {/* FILOZOFIA + WARTOŚCI */}
      <section style={{ padding: "6rem 3rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.8fr", gap: "5rem", alignItems: "start" }}>
          {/* Wartości */}
          <div>
            <p className="label" style={{ marginBottom: "1rem" }}>Nasze wartości</p>
            <h2 className="heading-md" style={{ marginBottom: "2rem" }}>Co nas wyróżnia</h2>
            {[
              { title: "Bez oceniania", desc: "Tu nie ma złych powodów, żeby przyjść. Przyjmujemy każdego — z czymkolwiek do nas trafi." },
              { title: "Oparcie w nauce", desc: "Pracujemy metodami potwierdzonymi naukowo: CBT, DBT, EMDR, ACT, podejście systemowe." },
              { title: "Kompleksowość", desc: "Psychoterapia, psychiatria, diagnoza i warsztaty — pod jednym dachem." },
              { title: "Człowiek w centrum", desc: "Każda osoba jest inna. Nie ma tu gotowych szablonów — jest uważne, indywidualne podejście." },
              { title: "Zadbani terapeuci", desc: "Regularnie szkolimy się i superwizujemy. Bo tylko zadbany terapeuta może zadbać o pacjenta." },
            ].map((item) => (
              // CSS klasa .value-item — hover w globals.css, bez JS
              <div key={item.title} className="value-item">
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.05rem", marginBottom: "0.35rem" }}>{item.title}</div>
                <p style={{ fontSize: "0.86rem", color: "var(--stone)", lineHeight: 1.65 }}>{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Kim jesteśmy */}
          <div>
            <h2 className="heading-md" style={{ marginBottom: "1.5rem" }}>Kim jesteśmy</h2>
            <p style={{ fontSize: "1rem", lineHeight: 1.78, color: "var(--ink-soft)", marginBottom: "1.1rem" }}>
              Centrum Przebudzenie powstało z potrzeby stworzenia miejsca, które łączy profesjonalizm
              z ludzkim podejściem. Wierzymy, że psychoterapia nie powinna być zimna ani kliniczna —
              powinna być relacją opartą na zaufaniu i bezpieczeństwie.
            </p>
            <p style={{ fontSize: "1rem", lineHeight: 1.78, color: "var(--ink-soft)", marginBottom: "1.1rem" }}>
              Nasz zespół tworzą specjaliści z różnych nurtów terapeutycznych, bo wiemy, że każdy
              człowiek potrzebuje czegoś innego. Psychiatrzy, psychoterapeuci, psycholodzy
              diagnostyczni, pedagog i instruktor MBSR — razem tworzymy przestrzeń pełnej opieki.
            </p>
            <p style={{ fontSize: "1rem", lineHeight: 1.78, color: "var(--ink-soft)", marginBottom: "2.5rem" }}>
              Współpracujemy ze sobą, konsultujemy trudne przypadki i wzajemnie się wspieramy.
              Pacjent nie jest sam z diagnozą — jest otoczony zespołem, który skupia na nim uwagę.
            </p>

            {/* Liczby */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1px", background: "var(--fog)", maxWidth: 380 }}>
              {[
                { num: "10+", label: "specjalistów", accent: true },
                { num: "5+", label: "lat doświadczenia", accent: false },
                { num: "12", label: "form pomocy", accent: false },
                { num: "∞", label: "troska", accent: true },
              ].map((s) => (
                <div key={s.label} style={{
                  padding: "1.25rem",
                  background: s.accent ? "var(--purple-pale)" : "var(--white)",
                  textAlign: "center",
                }}>
                  <div style={{
                    fontFamily: "var(--font-display)", fontSize: "2.2rem",
                    fontWeight: 300, color: s.accent ? "var(--purple)" : "var(--ink)", lineHeight: 1,
                  }}>{s.num}</div>
                  <div className="label" style={{ marginTop: "0.3rem" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ZESPÓŁ — pełna lista */}
      <section style={{ padding: "4rem 3rem 7rem", background: "var(--cream)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ marginBottom: "3rem" }}>
            <p className="label" style={{ marginBottom: "0.6rem" }}>Specjaliści</p>
            <h2 className="heading-lg">Nasz Zespół</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.35rem" }}>
            {teamMembers?.length > 0 ? (
              teamMembers.map((member: {
                _id: string; name: string; role: string; photo?: object;
                specializations?: string[]; approaches?: string[]; bio?: object[]
              }) => (
                <div key={member._id} style={{ background: "var(--white)" }}>
                  {/* Zdjęcie */}
                  <div style={{ aspectRatio: "3/4", overflow: "hidden", position: "relative", background: "var(--fog)" }}>
                    {member.photo && (
                      <Image
                        src={urlFor(member.photo).width(400).height(520).url()}
                        alt={member.name}
                        fill
                        style={{ objectFit: "cover", filter: "saturate(0.8)" }}
                      />
                    )}
                  </div>
                  {/* Info */}
                  <div style={{ padding: "1.25rem" }}>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "0.2rem" }}>
                      {member.name}
                    </div>
                    <div style={{ fontSize: "0.74rem", color: "var(--stone)", marginBottom: "0.9rem" }}>
                      {member.role}
                    </div>
                    {member.approaches && member.approaches.length > 0 && (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                        {member.approaches.slice(0, 3).map((a) => (
                          <span key={a} style={{
                            padding: "0.2rem 0.55rem", background: "var(--purple-pale)",
                            color: "var(--purple)", fontSize: "0.62rem", letterSpacing: "0.06em",
                          }}>
                            {a}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div style={{ gridColumn: "1/-1", color: "var(--stone)", fontSize: "0.9rem", padding: "2rem 0" }}>
                Dodaj specjalistów w Sanity Studio (localhost:3000/studio → Specjaliści).
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
