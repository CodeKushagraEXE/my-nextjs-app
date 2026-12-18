import Link from "next/link";
import { posts } from "@/lib/posts";

export default function BlogList({ posts: blogPosts }) {
  return (
    <section className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
          Blog
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">Latest posts</h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Three sample articles loaded from an array of objects and linked to
          dynamic detail pages.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {blogPosts.map((post) => (
          <article
            key={post.id}
            className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              {post.date}
            </p>
            <h2 className="mt-3 text-xl font-semibold text-slate-900">{post.title}</h2>
            <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{post.excerpt}</p>
            <Link
              href={`/blog/${post.id}`}
              className="mt-5 inline-flex text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Read more →
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export async function getStaticProps() {
  return {
    props: {
      posts,
    },
  };
}
