import Link from "next/link";
import { getPostById, posts } from "@/lib/posts";

export default function BlogPost({ post }) {
  return (
    <article className="mx-auto max-w-3xl">
      <Link
        href="/blog"
        className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
      >
        ← Back to blog
      </Link>

      <p className="mt-6 text-sm font-medium uppercase tracking-wide text-slate-500">
        {post.date} · {post.author}
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">{post.title}</h1>
      <p className="mt-6 text-lg leading-8 text-slate-700">{post.content}</p>
    </article>
  );
}

export async function getStaticPaths() {
  const paths = posts.map((post) => ({
    params: { id: post.id },
  }));

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const post = getPostById(params.id);

  if (!post) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      post,
    },
  };
}
