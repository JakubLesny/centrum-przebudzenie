import { defineField, defineType } from "sanity";

// Singleton — globalne ustawienia strony (kontakt, meta, tekst na hero itp.)
// To jedyny dokument tego typu — nie tworzysz wielu, tylko jeden edytujesz.

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Ustawienia strony",
  type: "document",
  fields: [
    defineField({
      name: "siteName",
      title: "Nazwa centrum",
      type: "string",
      initialValue: "Centrum Przebudzenie",
    }),

    // --- HERO ---
    defineField({
      name: "heroHeadline",
      title: "Hero — nagłówek główny",
      type: "string",
      description: "Duży tekst na stronie głównej",
      initialValue: "Tu możesz być sobą.",
    }),
    defineField({
      name: "heroSubtitle",
      title: "Hero — podtytuł",
      type: "text",
      rows: 2,
      initialValue:
        "Psychoterapia, psychiatria i diagnostyka w jednym miejscu — z troską, bez oceniania.",
    }),

    // --- KONTAKT ---
    defineField({
      name: "phone",
      title: "Telefon",
      type: "string",
      initialValue: "+48 575 072 425",
    }),
    defineField({
      name: "email",
      title: "E-mail",
      type: "string",
      initialValue: "kontakt@przebudzeniecentrum.pl",
    }),
    defineField({
      name: "address",
      title: "Adres",
      type: "text",
      rows: 2,
      initialValue: "ul. Przykładowa 1, 40-000 Katowice",
    }),
    defineField({
      name: "openingHours",
      title: "Godziny otwarcia",
      type: "string",
      initialValue: "Pon–Pt: 8:00–20:00",
    }),

    // --- SOCIAL MEDIA ---
    defineField({
      name: "facebookUrl",
      title: "Facebook URL",
      type: "url",
    }),
    defineField({
      name: "instagramUrl",
      title: "Instagram URL",
      type: "url",
    }),

    // --- META / SEO ---
    defineField({
      name: "seoDescription",
      title: "Opis SEO (meta description)",
      type: "text",
      rows: 2,
      description: "Wyświetla się w Google pod nazwą strony. Maks. 160 znaków.",
      initialValue:
        "Centrum Przebudzenie Katowice — psychoterapia, psychiatria i diagnoza psychologiczna. Umów wizytę online.",
    }),
  ],
  preview: {
    select: { title: "siteName" },
  },
});
