import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/sanity/queries";

export const metadata: Metadata = {
  title: "Blog",
  description: "Artykuły o zdrowiu psychicznym, psychoterapii i psychiatrii od specjalistów Centrum Przebudzenie.",
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="label-purple" style={{ marginBottom: "1rem" }}>Blog</p>
          <h1 className="heading-xl" style={{ maxWidth: 600, marginBottom: "1.5rem" }}>
            Wiedza i refleksje.
          </h1>
          <p style={{ fontSize: "1.05rem", color: "var(--ink-soft)", maxWidth: 460, lineHeight: 1.75 }}>
            Piszemy o zdrowiu psychicznym bez owijania w bawełnę — żeby wiedza
            była dostępna dla każdego.
          </p>
        </div>
      </section>

      <section style={{ padding: "5rem 3rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          {posts?.length > 0 ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
              {posts.map((post: {
                _id: string; title: string; slug: { current: string };
                publishedAt?: string; category?: string; excerpt?: string;
                authorName?: string; authorRole?: string
              }) => (
                <Link
                  key={post._id}
                  href={`/blog/${post.slug.current}`}
                  style={{
                    background: "var(--cream)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.75rem",
                    cursor: "pointer",
                    transition: "transform 0.28s",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.transform = "translateY(-4px)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.transform = "translateY(0)")}
                >
                  {/* Thumbnail placeholder */}
                  <div style={{
                    height: 200, background: "var(--purple-pale)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    overflow: "hidden",
                  }}>
                    <span style={{
                      fontFamily: "var(--font-display)", fontSize: "6rem",
                      fontWeight: 300, color: "var(--purple-light)",
                    }}>
                      {post.title.charAt(0)}
                    </span>
                  </div>

                  <div style={{ padding: "0 1.5rem 1.75rem" }}>
                    {post.category && (
                      <span style={{
                        fontSize: "0.62rem", letterSpacing: "0.15em",
                        textTransform: "uppercase", color: "var(--purple)",
                        display: "block", marginBottom: "0.5rem",
                      }}>
                        {post.category}
                      </span>
                    )}
                    <h2 style={{
                      fontFamily: "var(--font-display)", fontSize: "1.3rem",
                      fontWeight: 400, lineHeight: 1.25, color: "var(--ink)",
                      marginBottom: "0.6rem",
                    }}>
                      {post.title}
                    </h2>
                    {post.excerpt && (
                      <p style={{ fontSize: "0.85rem", color: "var(--stone)", lineHeight: 1.65, marginBottom: "1rem" }}>
                        {post.excerpt}
                      </p>
                    )}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "0.7rem", color: "var(--stone)" }}>
                        {post.publishedAt
                          ? new Date(post.publishedAt).toLocaleDateString("pl-PL", {
                              day: "numeric", month: "long", year: "numeric",
                            })
                          : ""}
                      </span>
                      {post.authorName && (
                        <span style={{ fontSize: "0.7rem", color: "var(--stone)" }}>
                          {post.authorName}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div style={{ color: "var(--stone)", fontSize: "0.9rem" }}>
              Dodaj pierwsze wpisy w{" "}
              <a href="/studio" style={{ color: "var(--purple)" }}>Sanity Studio</a>
              {" "}→ Wpisy blogowe.
            </div>
          )}
        </div>
      </section>
    </>
  );
}
