import { defineField, defineType } from "sanity";

// Ten schemat opisuje strukturę danych dla każdego specjalisty w zespole.
// Każde pole tutaj będzie polem formularza w Sanity Studio.

export const teamMemberType = defineType({
  name: "teamMember",
  title: "Specjalista",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Imię i nazwisko",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      title: "Rola / Tytuł zawodowy",
      type: "string",
      description: "Np. Psychoterapeuta, Psychiatra, Psycholog diagnostyczny",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "specializations",
      title: "Specjalizacje",
      type: "array",
      of: [{ type: "string" }],
      description: "Np. Depresja, ADHD, Zaburzenia lękowe",
    }),
    defineField({
      name: "photo",
      title: "Zdjęcie",
      type: "image",
      options: { hotspot: true }, // Hotspot pozwala wybrać punkt skupienia zdjęcia
    }),
    defineField({
      name: "bio",
      title: "Biogram",
      type: "array",
      of: [{ type: "block" }], // Rich text — bold, italic, listy, itp.
    }),
    defineField({
      name: "approaches",
      title: "Nurty terapeutyczne",
      type: "array",
      of: [{ type: "string" }],
      description: "Np. CBT, EMDR, Psychodynamiczny",
    }),
    defineField({
      name: "email",
      title: "E-mail kontaktowy (opcjonalnie)",
      type: "string",
    }),
    defineField({
      name: "order",
      title: "Kolejność wyświetlania",
      type: "number",
      description: "Niższy numer = wyżej na liście. Np. 1, 2, 3...",
    }),
  ],
  orderings: [
    {
      title: "Kolejność",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "role",
      media: "photo",
    },
  },
});
