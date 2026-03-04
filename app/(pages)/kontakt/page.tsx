import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Umów wizytę w Centrum Przebudzenie Katowice. Psychoterapia, psychiatria, diagnoza ADHD.",
};

export default function KontaktPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="label-purple" style={{ marginBottom: "1rem" }}>Kontakt</p>
          <h1 className="heading-xl" style={{ maxWidth: 580, marginBottom: "1.5rem" }}>
            Zrób pierwszy krok.
          </h1>
          <p style={{ fontSize: "1.05rem", color: "var(--ink-soft)", maxWidth: 440, lineHeight: 1.75 }}>
            Umówienie wizyty zajmuje chwilę. Jesteśmy tu dla Ciebie.
          </p>
        </div>
      </section>

      <section style={{ padding: "5rem 3rem 7rem" }}>
        <div style={{
          maxWidth: 1280, margin: "0 auto",
          display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "5rem",
        }}>

          {/* Lewa — dane kontaktowe */}
          <div>
            <h2 className="heading-md" style={{ marginBottom: "2.5rem" }}>Dane centrum</h2>

            {[
              {
                icon: "📞",
                label: "Telefon",
                value: "+48 575 072 425",
                sub: "Pon–Pt: 8:00–20:00",
              },
              {
                icon: "✉️",
                label: "E-mail",
                value: "kontakt@przebudzeniecentrum.pl",
                sub: "Odpowiadamy w ciągu 24h",
              },
              {
                icon: "📍",
                label: "Adres",
                value: "Katowice",
                sub: "Dokładny adres po umówieniu wizyty",
              },
              {
                icon: "🕐",
                label: "Godziny przyjęć",
                value: "Pon–Pt: 8:00–20:00",
                sub: "Soboty: indywidualnie",
              },
            ].map((item) => (
              <div key={item.label} style={{
                display: "flex", gap: "1rem",
                marginBottom: "2rem", alignItems: "flex-start",
              }}>
                <div style={{
                  width: 42, height: 42, borderRadius: "50%",
                  background: "var(--purple-pale)", display: "flex",
                  alignItems: "center", justifyContent: "center",
                  fontSize: "1.1rem", flexShrink: 0,
                }}>
                  {item.icon}
                </div>
                <div>
                  <div className="label" style={{ marginBottom: "0.3rem" }}>{item.label}</div>
                  <div style={{ fontSize: "0.96rem", color: "var(--ink)", fontWeight: 400, marginBottom: "0.15rem" }}>
                    {item.value}
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "var(--stone)" }}>{item.sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Prawa — formularz + widget */}
          <div>
            <h2 className="heading-md" style={{ marginBottom: "2rem" }}>Umów wizytę</h2>

            {/* Placeholder widgetu MyDR */}
            <div style={{
              border: "1px dashed rgba(116,67,151,0.3)",
              padding: "3rem 2rem",
              background: "var(--purple-pale)",
              textAlign: "center",
              marginBottom: "3rem",
            }}>
              <div style={{
                width: 52, height: 52, borderRadius: "50%",
                background: "var(--purple-light)", display: "flex",
                alignItems: "center", justifyContent: "center",
                fontSize: "1.4rem", margin: "0 auto 1rem",
              }}>
                📅
              </div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "0.5rem" }}>
                Widget rezerwacji MyDR
              </h3>
              <p style={{ fontSize: "0.84rem", color: "var(--stone)", lineHeight: 1.65 }}>
                Tu pojawi się interaktywny kalendarz do umawiania wizyt.
                System MyDR pozwala wybrać specjalistę i termin online.
              </p>
            </div>

            {/* Formularz kontaktowy */}
            <div style={{ marginBottom: "0.75rem" }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", marginBottom: "1.5rem" }}>
                Lub wyślij wiadomość
              </h3>
            </div>

            <form style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                {["Imię", "Nazwisko"].map((label) => (
                  <div key={label} style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                    <label className="label">{label}</label>
                    <input
                      type="text"
                      style={{
                        padding: "0.85rem 1rem",
                        border: "1px solid rgba(140,131,122,0.28)",
                        background: "transparent",
                        color: "var(--ink)",
                        fontFamily: "var(--font-body)",
                        fontSize: "0.92rem",
                        outline: "none",
                        width: "100%",
                      }}
                    />
                  </div>
                ))}
              </div>

              {[
                { label: "E-mail", type: "email" },
                { label: "Telefon (opcjonalnie)", type: "tel" },
              ].map((field) => (
                <div key={field.label} style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                  <label className="label">{field.label}</label>
                  <input
                    type={field.type}
                    style={{
                      padding: "0.85rem 1rem",
                      border: "1px solid rgba(140,131,122,0.28)",
                      background: "transparent",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.92rem",
                      outline: "none",
                    }}
                  />
                </div>
              ))}

              <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                <label className="label">Czego szukasz?</label>
                <select style={{
                  padding: "0.85rem 1rem",
                  border: "1px solid rgba(140,131,122,0.28)",
                  background: "transparent",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.92rem",
                  appearance: "none",
                  outline: "none",
                }}>
                  <option value="">Wybierz...</option>
                  <option>Psychoterapia indywidualna</option>
                  <option>Psychiatria</option>
                  <option>Diagnoza ADHD</option>
                  <option>Psychoterapia dzieci</option>
                  <option>MBSR / Mindfulness</option>
                  <option>Inne</option>
                </select>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                <label className="label">Wiadomość</label>
                <textarea
                  rows={4}
                  style={{
                    padding: "0.85rem 1rem",
                    border: "1px solid rgba(140,131,122,0.28)",
                    background: "transparent",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.92rem",
                    resize: "vertical",
                    outline: "none",
                  }}
                />
              </div>

              <button
                type="submit"
                className="btn btn-dark"
                style={{ alignSelf: "flex-start", marginTop: "0.5rem" }}
              >
                Wyślij wiadomość
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
