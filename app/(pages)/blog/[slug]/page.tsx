import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { getPostBySlug, getAllPostSlugs } from "@/lib/sanity/queries";

// Generujemy statyczne strony dla wszystkich slugów w momencie budowania
export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((s: { slug: string }) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  return {
    title: post?.title ?? "Wpis",
    description: post?.excerpt ?? "",
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  return (
    <>
      {/* HERO POSTA */}
      <section style={{
        padding: "10rem 3rem 4rem",
        background: "var(--cream)",
        borderBottom: "1px solid var(--fog)",
      }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          {post.category && (
            <span className="label-purple" style={{ display: "block", marginBottom: "1.2rem" }}>
              {post.category}
            </span>
          )}
          <h1 className="heading-xl" style={{ marginBottom: "1.5rem" }}>
            {post.title}
          </h1>
          <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
            {post.authorName && (
              <span style={{ fontSize: "0.84rem", color: "var(--stone)" }}>
                {post.authorName}
                {post.authorRole ? ` · ${post.authorRole}` : ""}
              </span>
            )}
            {post.publishedAt && (
              <span style={{ fontSize: "0.84rem", color: "var(--stone)" }}>
                {new Date(post.publishedAt).toLocaleDateString("pl-PL", {
                  day: "numeric", month: "long", year: "numeric",
                })}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* TREŚĆ */}
      <article style={{ padding: "4rem 3rem 7rem" }}>
        <div className="prose" style={{ maxWidth: 760, margin: "0 auto" }}>
          {post.body && <PortableText value={post.body} />}
        </div>
      </article>
    </>
  );
}
