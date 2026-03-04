import { defineField, defineType } from "sanity";

// Schemat dla wpisów blogowych

export const postType = defineType({
  name: "post",
  title: "Wpis blogowy",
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
    }),
    defineField({
      name: "category",
      title: "Kategoria",
      type: "string",
      options: {
        list: [
          { title: "Psychoterapia", value: "psychoterapia" },
          { title: "Psychiatria", value: "psychiatria" },
          { title: "ADHD", value: "adhd" },
          { title: "Mindfulness", value: "mindfulness" },
          { title: "Zdrowie psychiczne", value: "zdrowie-psychiczne" },
          { title: "Dla rodziców", value: "dla-rodzicow" },
        ],
      },
    }),
    defineField({
      name: "excerpt",
      title: "Zajawka (skrót artykułu)",
      type: "text",
      rows: 3,
      description: "Pojawia się na liście wpisów. Maks. 200 znaków.",
    }),
    defineField({
      name: "featuredImage",
      title: "Zdjęcie główne",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "author",
      title: "Autor",
      type: "reference",
      to: [{ type: "teamMember" }], // Odniesienie do specjalisty z zespołu
      description: "Wybierz autora z listy specjalistów",
    }),
    defineField({
      name: "body",
      title: "Treść artykułu",
      type: "array",
      of: [
        { type: "block" }, // Paragraf, nagłówki, cytaty
        {
          type: "image", // Możliwość wstawiania zdjęć w treści
          options: { hotspot: true },
        },
      ],
    }),
  ],
  orderings: [
    {
      title: "Najnowsze",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "publishedAt",
      media: "featuredImage",
    },
    prepare({ title, subtitle, media }) {
      return {
        title,
        subtitle: subtitle
          ? new Date(subtitle).toLocaleDateString("pl-PL")
          : "Brak daty",
        media,
      };
    },
  },
});
