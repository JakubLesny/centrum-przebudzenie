// Ten plik zbiera wszystkie schematy i eksportuje je razem.
// Kiedy dodasz nowy typ danych, dopisz go tutaj.

import { teamMemberType } from "./teamMember";
import { serviceType } from "./service";
import { postType } from "./post";
import { newsType } from "./news";
import { eventType } from "./event";
import { testimonialType } from "./testimonial";
import { spaceType } from "./space";
import { siteSettingsType } from "./siteSettings";

export const schemaTypes = [
  // Treści
  postType,        // Blog — artykuły merytoryczne specjalistów
  newsType,        // Aktualności — życie centrum
  eventType,       // Kalendarium — warsztaty, grupy, webinary
  testimonialType, // Opinie pacjentów (curated — z ZnanyLekarz / Google / bezpośrednie)
  // Ludzie i usługi
  teamMemberType,
  serviceType,
  spaceType,       // Przestrzenie / Gabinety — galeria pomieszczeń
  // Ustawienia globalne
  siteSettingsType,
];
