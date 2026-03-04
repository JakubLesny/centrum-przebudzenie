import { defineField, defineType } from "sanity";

// Schemat dla każdej usługi/formy pomocy (psychoterapia, psychiatria, MBSR itp.)

export const serviceType = defineType({
  name: "service",
  title: "Usługa",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Nazwa usługi",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL (slug)",
      type: "slug",
      options: { source: "title" }, // Sanity automatycznie generuje slug z tytułu
      description: "Adres URL np. /oferta/psychoterapia-indywidualna",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "shortDescription",
      title: "Krótki opis (na kafelku)",
      type: "text",
      rows: 3,
      description: "Maks. 120 znaków — pojawia się w siatce usług na stronie głównej",
    }),
    defineField({
      name: "description",
      title: "Pełny opis",
      type: "array",
      of: [{ type: "block" }],
      description: "Szczegółowy opis — pojawia się na podstronie usługi",
    }),
    defineField({
      name: "icon",
      title: "Ikona / Zdjęcie",
      type: "image",
    }),
    defineField({
      name: "category",
      title: "Kategoria",
      type: "string",
      options: {
        list: [
          { title: "Terapia", value: "therapy" },
          { title: "Psychiatria", value: "psychiatry" },
          { title: "Diagnoza", value: "diagnosis" },
          { title: "Warsztaty", value: "workshops" },
          { title: "Dzieci i młodzież", value: "children" },
        ],
      },
    }),
    defineField({
      name: "priceRange",
      title: "Przedział cenowy",
      type: "string",
      description: "Np. 150–200 zł lub Na życzenie",
    }),
    defineField({
      name: "duration",
      title: "Czas trwania",
      type: "string",
      description: "Np. 50 min lub 90 min",
    }),
    defineField({
      name: "featured",
      title: "Wyróżniona (pokaż na stronie głównej)",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Kolejność wyświetlania",
      type: "number",
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "icon",
    },
  },
});
