import { client } from "./client";

// ─── GROQ — język zapytań Sanity ───────────────────────────────────────────
// GROQ to coś jak SQL, ale dla Sanity. Składnia:
//   *[_type == "post"]           → wszystkie dokumenty typu "post"
//   { title, slug, excerpt }     → pobierz tylko te pola (projekcja)
//   | order(publishedAt desc)    → sortowanie
//   [0...3]                      → pierwsze 3 wyniki
// ───────────────────────────────────────────────────────────────────────────

// Globalne ustawienia strony (singleton)
export async function getSiteSettings() {
  return client.fetch(`*[_type == "siteSettings"][0]`);
}

// Wszyscy specjaliści, posortowani wg kolejności
export async function getTeamMembers() {
  return client.fetch(`
    *[_type == "teamMember"] | order(order asc) {
      _id,
      name,
      role,
      specializations,
      photo,
      bio,
      approaches
    }
  `);
}

// Pierwsze 4 osoby z zespołu (do strony głównej)
export async function getFeaturedTeamMembers() {
  return client.fetch(`
    *[_type == "teamMember"] | order(order asc) [0...4] {
      _id,
      name,
      role,
      specializations,
      photo
    }
  `);
}

// Wszystkie usługi
export async function getServices() {
  return client.fetch(`
    *[_type == "service"] | order(order asc) {
      _id,
      title,
      slug,
      shortDescription,
      category,
      priceRange,
      duration,
      icon,
      featured
    }
  `);
}

// Usługi z cenami (do dropdowna cennika w nawigacji)
export async function getServicesForPricing() {
  return client.fetch(`
    *[_type == "service"] | order(order asc) {
      _id,
      title,
      slug,
      category,
      priceRange,
      duration
    }
  `);
}

// Usługi wyróżnione (na stronę główną)
export async function getFeaturedServices() {
  return client.fetch(`
    *[_type == "service" && featured == true] | order(order asc) {
      _id,
      title,
      slug,
      shortDescription,
      icon
    }
  `);
}

// Jedna usługa po slugu (do podstrony /oferta/[slug])
export async function getServiceBySlug(slug: string) {
  return client.fetch(
    `*[_type == "service" && slug.current == $slug][0] {
      _id,
      title,
      description,
      priceRange,
      duration,
      category,
      icon
    }`,
    { slug }
  );
}

// Wszystkie posty blogowe
export async function getPosts() {
  return client.fetch(`
    *[_type == "post"] | order(publishedAt desc) {
      _id,
      title,
      slug,
      publishedAt,
      category,
      excerpt,
      featuredImage,
      "authorName": author->name,
      "authorRole": author->role
    }
  `);
}

// Ostatnie 3 posty (do strony głównej)
export async function getLatestPosts() {
  return client.fetch(`
    *[_type == "post"] | order(publishedAt desc) [0...3] {
      _id,
      title,
      slug,
      publishedAt,
      category,
      excerpt
    }
  `);
}

// Jeden post po slugu (do podstrony /blog/[slug])
export async function getPostBySlug(slug: string) {
  return client.fetch(
    `*[_type == "post" && slug.current == $slug][0] {
      _id,
      title,
      publishedAt,
      category,
      featuredImage,
      body,
      "authorName": author->name,
      "authorRole": author->role,
      "authorPhoto": author->photo
    }`,
    { slug }
  );
}

// Slugi wszystkich postów (do generateStaticParams)
export async function getAllPostSlugs() {
  return client.fetch(`*[_type == "post"]{ "slug": slug.current }`);
}

// Slugi wszystkich usług
export async function getAllServiceSlugs() {
  return client.fetch(`*[_type == "service"]{ "slug": slug.current }`);
}

// ─── AKTUALNOŚCI ─────────────────────────────────────────────────────────────

// Wszystkie aktualności (pinnowane pierwsze, potem wg daty)
export async function getNews() {
  return client.fetch(`
    *[_type == "news"] | order(pinned desc, publishedAt desc) {
      _id,
      title,
      slug,
      publishedAt,
      category,
      excerpt,
      featuredImage,
      pinned
    }
  `);
}

// Ostatnie 3 aktualności (do strony głównej)
export async function getLatestNews() {
  return client.fetch(`
    *[_type == "news"] | order(pinned desc, publishedAt desc) [0...3] {
      _id,
      title,
      slug,
      publishedAt,
      category,
      excerpt,
      featuredImage
    }
  `);
}

// Jedna aktualność po slugu
export async function getNewsBySlug(slug: string) {
  return client.fetch(
    `*[_type == "news" && slug.current == $slug][0] {
      _id,
      title,
      publishedAt,
      category,
      featuredImage,
      body
    }`,
    { slug }
  );
}

// Slugi wszystkich aktualności
export async function getAllNewsSlugs() {
  return client.fetch(`*[_type == "news"]{ "slug": slug.current }`);
}

// ─── WYDARZENIA ───────────────────────────────────────────────────────────────

// Nadchodzące wydarzenia (od teraz, posortowane rosnąco po dacie)
export async function getUpcomingEvents() {
  const now = new Date().toISOString();
  return client.fetch(
    `*[_type == "event" && startDate >= $now] | order(startDate asc) {
      _id,
      title,
      slug,
      type,
      startDate,
      endDate,
      location,
      price,
      registrationLink,
      registrationEmail,
      image,
      featuredOnHome,
      "conductorName": conductor->name
    }`,
    { now }
  );
}

// Wyróżnione nadchodzące wydarzenia (do strony głównej — max 3)
export async function getFeaturedUpcomingEvents() {
  const now = new Date().toISOString();
  return client.fetch(
    `*[_type == "event" && startDate >= $now && featuredOnHome == true] | order(startDate asc) [0...3] {
      _id,
      title,
      slug,
      type,
      startDate,
      location,
      price,
      registrationLink,
      registrationEmail,
      image
    }`,
    { now }
  );
}

// Archiwalne wydarzenia (przeszłe, posortowane malejąco)
export async function getPastEvents() {
  const now = new Date().toISOString();
  return client.fetch(
    `*[_type == "event" && startDate < $now] | order(startDate desc) {
      _id,
      title,
      slug,
      type,
      startDate,
      location
    }`,
    { now }
  );
}

// Jedno wydarzenie po slugu
export async function getEventBySlug(slug: string) {
  return client.fetch(
    `*[_type == "event" && slug.current == $slug][0] {
      _id,
      title,
      type,
      startDate,
      endDate,
      isRecurring,
      location,
      description,
      price,
      capacity,
      registrationLink,
      registrationEmail,
      image,
      "conductorName": conductor->name,
      "conductorRole": conductor->role,
      "conductorPhoto": conductor->photo
    }`,
    { slug }
  );
}

// Slugi wszystkich wydarzeń
export async function getAllEventSlugs() {
  return client.fetch(`*[_type == "event"]{ "slug": slug.current }`);
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────

// Wyróżnione opinie na stronę główną (maks. 6)
export async function getFeaturedTestimonials() {
  return client.fetch(`
    *[_type == "testimonial" && featured == true] | order(publishedAt desc) [0...6] {
      _id,
      text,
      authorName,
      authorInitials,
      rating,
      source,
      sourceUrl,
      specialistName,
      publishedAt
    }
  `);
}

// Wszystkie opinie (do ewentualnej osobnej podstrony)
export async function getAllTestimonials() {
  return client.fetch(`
    *[_type == "testimonial"] | order(featured desc, publishedAt desc) {
      _id,
      text,
      authorName,
      authorInitials,
      rating,
      source,
      sourceUrl,
      specialistName,
      publishedAt
    }
  `);
}

// ─── PRZESTRZENIE / GABINETY ──────────────────────────────────────────────────

// Widoczne przestrzenie, posortowane wg kolejności (do galerii na homepage)
export async function getSpaces() {
  return client.fetch(`
    *[_type == "space" && featured == true] | order(order asc) {
      _id,
      name,
      caption,
      photo
    }
  `);
}
