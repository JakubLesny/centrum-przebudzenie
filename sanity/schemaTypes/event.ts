import { defineField, defineType } from "sanity";

// Kalendarium wydarzeń — warsztaty, grupy terapeutyczne, webinary,
// przerwy w pracy centrum. Wyświetlane na stronie głównej i /wydarzenia.

export const eventType = defineType({
  name: "event",
  title: "Wydarzenie",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Nazwa wydarzenia",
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
      name: "type",
      title: "Typ wydarzenia",
      type: "string",
      options: {
        list: [
          { title: "Warsztat", value: "warsztat" },
          { title: "Grupa terapeutyczna", value: "grupa" },
          { title: "Webinar", value: "webinar" },
          { title: "Kurs (wielosesyjny)", value: "kurs" },
          { title: "Przerwa / zmiana godzin", value: "przerwa" },
          { title: "Inne", value: "inne" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "startDate",
      title: "Data i godzina rozpoczęcia",
      type: "datetime",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "endDate",
      title: "Data i godzina zakończenia",
      type: "datetime",
      description: "Dla wydarzeń wielodniowych (np. kurs MBSR). Zostaw puste dla jednosesyjnych.",
    }),
    defineField({
      name: "isRecurring",
      title: "Wydarzenie cykliczne?",
      type: "boolean",
      initialValue: false,
      description: "Np. cotygodniowa grupa — zaznacz i opisz cykl w polu Opis.",
    }),
    defineField({
      name: "location",
      title: "Miejsce",
      type: "string",
      options: {
        list: [
          { title: "Stacjonarnie — ul. Dobrego Urobku 13, Katowice", value: "stacjonarnie" },
          { title: "Online (Zoom / Teams)", value: "online" },
          { title: "Hybrydowo", value: "hybrydowo" },
        ],
        layout: "radio",
      },
      initialValue: "stacjonarnie",
    }),
    defineField({
      name: "description",
      title: "Opis wydarzenia",
      type: "array",
      of: [{ type: "block" }],
      description: "Dla cyklicznych: opisz tu harmonogram cyklu.",
    }),
    defineField({
      name: "price",
      title: "Cena",
      type: "string",
      description: 'Np. "150 zł / spotkanie" lub "Bezpłatnie"',
    }),
    defineField({
      name: "capacity",
      title: "Liczba miejsc",
      type: "number",
      description: "Zostaw puste jeśli brak limitu.",
    }),
    defineField({
      name: "registrationLink",
      title: "Link do zapisów",
      type: "url",
      description: "MyDR, Calendly lub inny system rezerwacji.",
    }),
    defineField({
      name: "registrationEmail",
      title: "Email do zapisów (alternatywa)",
      type: "string",
      description: "Jeśli zapisy przez email zamiast linku.",
    }),
    defineField({
      name: "image",
      title: "Grafika wydarzenia",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "featuredOnHome",
      title: "Wyróżnij na stronie głównej",
      type: "boolean",
      initialValue: false,
      description: "Wydarzenie pojawi się w sekcji Nadchodzące wydarzenia na homepage.",
    }),
    defineField({
      name: "conductor",
      title: "Prowadzący",
      type: "reference",
      to: [{ type: "teamMember" }],
      description: "Wybierz specjalistę prowadzącego (opcjonalne).",
    }),
  ],
  orderings: [
    {
      title: "Najbliższe",
      name: "startDateAsc",
      by: [{ field: "startDate", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "startDate",
      media: "image",
      type: "type",
    },
    prepare({ title, subtitle, media, type }) {
      const typeLabels: Record<string, string> = {
        warsztat: "🎯 Warsztat",
        grupa: "👥 Grupa",
        webinar: "💻 Webinar",
        kurs: "📚 Kurs",
        przerwa: "⏸ Przerwa",
        inne: "📅 Inne",
      };
      return {
        title: `${typeLabels[type] ?? "📅"} ${title}`,
        subtitle: subtitle
          ? new Date(subtitle).toLocaleDateString("pl-PL", {
              day: "numeric",
              month: "long",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })
          : "Brak daty",
        media,
      };
    },
  },
});
