import { defineField, defineType } from "sanity";

// Aktualności centrum — bieżące informacje o życiu placówki:
// nowi specjaliści, zmiany w ofercie, promocje, komunikaty.
// Różni się od bloga tym, że to głos centrum, nie artykuły merytoryczne.

export const newsType = defineType({
  name: "news",
  title: "Aktualności",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Tytuł",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL (slug)",
      type: "slug",
      options: { source: "title" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Data publikacji",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Kategoria",
      type: "string",
      options: {
        list: [
          { title: "Nowy specjalista", value: "nowy-specjalista" },
          { title: "Nowa usługa", value: "nowa-usluga" },
          { title: "Zmiana w ofercie", value: "zmiana-oferty" },
          { title: "Komunikat", value: "komunikat" },
          { title: "Wyróżnienie / nagroda", value: "wyróznienie" },
          { title: "Inne", value: "inne" },
        ],
      },
    }),
    defineField({
      name: "excerpt",
      title: "Zajawka",
      type: "text",
      rows: 2,
      description: "Krótki opis widoczny na liście aktualności. Maks. 160 znaków.",
    }),
    defineField({
      name: "featuredImage",
      title: "Zdjęcie",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "body",
      title: "Treść",
      type: "array",
      of: [
        { type: "block" },
        { type: "image", options: { hotspot: true } },
      ],
    }),
    defineField({
      name: "pinned",
      title: "Przypnij na górze",
      type: "boolean",
      description: "Przypięte aktualności zawsze pojawiają się na początku listy.",
      initialValue: false,
    }),
  ],
  orderings: [
    {
      title: "Najnowsze",
      name: "publishedAtDesc",
      by: [
        { field: "pinned", direction: "desc" },
        { field: "publishedAt", direction: "desc" },
      ],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "publishedAt",
      media: "featuredImage",
      pinned: "pinned",
    },
    prepare({ title, subtitle, media, pinned }) {
      return {
        title: `${pinned ? "📌 " : ""}${title}`,
        subtitle: subtitle
          ? new Date(subtitle).toLocaleDateString("pl-PL")
          : "Brak daty",
        media,
      };
    },
  },
});
