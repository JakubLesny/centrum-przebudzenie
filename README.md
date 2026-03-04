# Centrum Przebudzenie — strona Next.js + Sanity

Kompletna instrukcja uruchomienia projektu od zera.

---

## KROK 1 — Utwórz konto GitHub

1. Wejdź na **github.com** → Sign up
2. Wybierz darmowy plan (Free)
3. Zatwierdź e-mail

GitHub to miejsce gdzie przechowujemy kod — tak jak Google Drive, ale dla projektów programistycznych.

---

## KROK 2 — Utwórz konto Sanity

1. Wejdź na **sanity.io** → Get started → Zaloguj przez GitHub
2. Kliknij **"New Project"**
3. Nazwij projekt: `centrum-przebudzenie`
4. Dataset: zostaw `production`
5. **Zapisz Project ID** — znajdziesz go w ustawieniach projektu

Sanity to Twój CMS — tu będziesz dodawać specjalistów, usługi, posty.

---

## KROK 3 — Utwórz konto Vercel

1. Wejdź na **vercel.com** → Sign up → Continue with GitHub
2. To tyle — konto połączone z GitHub automatycznie

Vercel to hosting — Twoja strona będzie tam działać za darmo.

---

## KROK 4 — Otwórz projekt w VS Code

1. Otwórz VS Code
2. File → Open Folder → wybierz folder `centrum-przebudzenie`
3. Otwórz terminal w VS Code: Terminal → New Terminal

---

## KROK 5 — Zainstaluj zależności

W terminalu VS Code wpisz:

```bash
npm install
```

Poczekaj ~1-2 minuty. npm pobierze wszystkie biblioteki (Next.js, Sanity, itp.).

---

## KROK 6 — Skonfiguruj zmienne środowiskowe

1. Skopiuj plik `.env.local.example` i nazwij go `.env.local`
2. Otwórz `.env.local` i uzupełnij:

```
NEXT_PUBLIC_SANITY_PROJECT_ID="twoje-project-id-z-sanity"
NEXT_PUBLIC_SANITY_DATASET="production"
```

Gdzie znaleźć Project ID?
→ sanity.io/manage → Twój projekt → Settings → API → Project ID

---

## KROK 7 — Uruchom lokalnie

```bash
npm run dev
```

Otwórz przeglądarkę: **http://localhost:3000**

Twoja strona działa lokalnie! 🎉

---

## KROK 8 — Otwórz Sanity Studio

Wejdź na **http://localhost:3000/studio**

Tu możesz:
- Dodać specjalistów (Specjalista → + Create)
- Dodać usługi (Usługa → + Create)
- Napisać posty blogowe (Wpis blogowy → + Create)
- Ustawić dane kontaktowe (Ustawienia strony)

Po zapisaniu danych — strona główna automatycznie je pobierze!

---

## KROK 9 — Wyślij kod na GitHub

W terminalu VS Code:

```bash
git init
git add .
git commit -m "Pierwsza wersja strony"
```

Potem na GitHub.com:
1. Kliknij "+" → New repository
2. Nazwij: `centrum-przebudzenie`
3. Nie zaznaczaj żadnych opcji (puste repo)
4. Skopiuj komendy które GitHub pokaże (git remote add origin...)
5. Wklej je w terminal i wykonaj

---

## KROK 10 — Wdróż na Vercel

1. Wejdź na **vercel.com** → New Project
2. Import → wybierz repo `centrum-przebudzenie` z GitHub
3. W sekcji **Environment Variables** dodaj:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` = twoje project id
   - `NEXT_PUBLIC_SANITY_DATASET` = production
4. Kliknij **Deploy**

Za ~2 minuty Twoja strona będzie żyć pod adresem np.:
`centrum-przebudzenie.vercel.app`

---

## Struktura plików — co gdzie jest

```
app/
  page.tsx              ← Strona główna
  layout.tsx            ← Wrapper (Nav + Footer, wspólne dla wszystkich stron)
  globals.css           ← Globalne style CSS
  (pages)/
    o-nas/page.tsx      ← Strona "O nas" z zespołem
    oferta/page.tsx     ← Lista usług
    oferta/[slug]/      ← Podstrona konkretnej usługi
    blog/page.tsx       ← Lista wpisów
    blog/[slug]/        ← Pełny wpis blogowy
    kontakt/page.tsx    ← Formularz i dane kontaktowe
  studio/               ← Sanity Studio (panel CMS)

components/
  Nav.tsx               ← Nawigacja
  Footer.tsx            ← Stopka

lib/sanity/
  client.ts             ← Połączenie z Sanity
  queries.ts            ← Zapytania GROQ (pobieranie danych)

sanity/schemaTypes/
  teamMember.ts         ← Schemat specjalisty
  service.ts            ← Schemat usługi
  post.ts               ← Schemat wpisu blogowego
  siteSettings.ts       ← Schemat ustawień strony
```

---

## Najczęstsze pytania

**Q: Strona pokazuje placeholder zamiast zdjęć?**
A: Dodaj specjalistów w Sanity Studio → /studio. Strona pobiera dane z CMS — bez danych pokazuje placeholders.

**Q: Błąd "NEXT_PUBLIC_SANITY_PROJECT_ID is not defined"?**
A: Sprawdź czy masz plik `.env.local` (nie `.env.local.example`) z uzupełnionym project ID.

**Q: Jak zmienić kolory/font?**
A: Otwórz `app/globals.css` → sekcja `:root` na górze pliku. Tam są wszystkie zmienne kolorystyczne.

**Q: Jak dodać nową podstronę?**
A: Utwórz folder w `app/(pages)/` i dodaj plik `page.tsx`. Next.js automatycznie tworzy z niego URL.
