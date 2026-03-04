// testimonial.ts — schemat opinii/recenzji pacjentów
// Opinie dodawane ręcznie przez administratora (curated social proof).
// Strategia: ZnanyLekarz i Google nie mają publicznego API (lub jest płatne),
// więc najlepsze podejście to ręczne wklejanie najlepszych opinii do Sanity.

import { defineType, defineField } from "sanity";

export const testimonialType = defineType({
  name: "testimonial",
  title: "Opinie pacjentów",
  type: "document",

  fields: [
    defineField({
      name: "text",
      title: "Treść opinii",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required().max(600),
      description: "Treść opinii (maks. 600 znaków). Skróć jeśli trzeba.",
    }),

    defineField({
      name: "authorName",
      title: "Imię autora",
      type: "string",
      description: "Tylko imię (np. 'Anna', 'Marek K.'). Nie podawaj nazwiska.",
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "authorInitials",
      title: "Inicjały (do avatara)",
      type: "string",
      description: "1-2 litery, np. 'A' lub 'MK'. Generowane automatycznie z imienia.",
    }),

    defineField({
      name: "rating",
      title: "Ocena (1-5)",
      type: "number",
      initialValue: 5,
      validation: (rule) => rule.required().min(1).max(5).integer(),
    }),

    defineField({
      name: "source",
      title: "Źródło opinii",
      type: "string",
      options: {
        list: [
          { title: "ZnanyLekarz", value: "znanyLekarz" },
          { title: "Google", value: "google" },
          { title: "Bezpośrednio od pacjenta", value: "direct" },
        ],
        layout: "radio",
      },
      initialValue: "znanyLekarz",
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "sourceUrl",
      title: "Link do oryginalnej opinii (opcjonalnie)",
      type: "url",
      description: "Jeśli chcesz linkować do profilu na ZnanyLekarz lub Google.",
    }),

    defineField({
      name: "specialistName",
      title: "Specjalista, którego dotyczy opinia (opcjonalnie)",
      type: "string",
      description: "Np. 'Karolina Saternus-Piech'. Zostaw puste jeśli dotyczy całego centrum.",
    }),

    defineField({
      name: "featured",
      title: "Wyróżniona (pokazuj na stronie głównej)",
      type: "boolean",
      initialValue: true,
      description: "Zaznaczone = opinia pojawi się w sekcji na homepage.",
    }),

    defineField({
      name: "publishedAt",
      title: "Data dodania",
      type: "date",
      initialValue: () => new Date().toISOString().split("T")[0],
    }),
  ],

  orderings: [
    {
      title: "Najnowsze",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
    {
      title: "Wyróżnione najpierw",
      name: "featuredFirst",
      by: [
        { field: "featured", direction: "desc" },
        { field: "publishedAt", direction: "desc" },
      ],
    },
  ],

  preview: {
    select: {
      title: "authorName",
      subtitle: "text",
      featured: "featured",
      source: "source",
      rating: "rating",
    },
    prepare({ title, subtitle, featured, source, rating }) {
      const stars = "★".repeat(rating ?? 5);
      const sourceLabel =
        source === "znanyLekarz"
          ? "ZnanyLekarz"
          : source === "google"
          ? "Google"
          : "Bezpośrednia";
      return {
        title: `${featured ? "⭐ " : ""}${title}`,
        subtitle: `${stars} · ${sourceLabel} — ${subtitle?.substring(0, 60) ?? ""}…`,
      };
    },
  },
});
