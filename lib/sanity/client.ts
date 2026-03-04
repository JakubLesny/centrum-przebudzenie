import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

// Klient Sanity — to przez niego Next.js pobiera dane z CMS-a
export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: "2024-01-01", // Zawsze używaj stałej daty — nie "latest"
  useCdn: true, // CDN = szybsze ładowanie dla użytkowników
});

// Builder do generowania URL-i zdjęć z Sanity
const builder = imageUrlBuilder(client);

// Funkcja pomocnicza: urlFor(zdjecie).width(800).url()
export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}
