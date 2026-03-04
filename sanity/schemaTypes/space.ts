// space.ts — schemat przestrzeni/gabinetów centrum
// Każda karta to jedno pomieszczenie (gabinet terapeutyczny, sala grupowa, poczekalnia itp.)
// Zdjęcia są wyświetlane w asymetrycznym gridzie na stronie głównej.

import { defineType, defineField } from "sanity";

export const spaceType = defineType({
  name: "space",
  title: "Przestrzenie / Gabinety",
  type: "document",

  fields: [
    defineField({
      name: "name",
      title: "Nazwa pomieszczenia",
      type: "string",
      description: "Np. 'Gabinet terapii', 'Sala grupowa', 'Poczekalnia'.",
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "photo",
      title: "Zdjęcie",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
      description: "Zalecane: min. 1200×900 px. Format poziomy lub portretowy.",
    }),

    defineField({
      name: "caption",
      title: "Krótki opis (opcjonalnie)",
      type: "string",
      description: "Np. 'Przestrzeń 18 m² dla komfortowej pracy indywidualnej'.",
    }),

    defineField({
      name: "featured",
      title: "Widoczne na stronie głównej",
      type: "boolean",
      initialValue: true,
      description: "Odznacz, jeśli chcesz tymczasowo ukryć to pomieszczenie.",
    }),

    defineField({
      name: "order",
      title: "Kolejność wyświetlania",
      type: "number",
      initialValue: 10,
      description: "Mniejsza liczba = wcześniej. Pierwsze zdjęcie zajmuje duże miejsce w gridzie.",
    }),
  ],

  orderings: [
    {
      title: "Kolejność wyświetlania",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],

  preview: {
    select: {
      title: "name",
      subtitle: "caption",
      media: "photo",
      featured: "featured",
    },
    prepare({ title, subtitle, media, featured }) {
      return {
        title: `${featured ? "" : "⊘ "}${title}`,
        subtitle: subtitle ?? "Brak opisu",
        media,
      };
    },
  },
});
