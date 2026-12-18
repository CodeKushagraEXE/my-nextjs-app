export default function About() {
  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
          About
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">About NextBlog</h1>
      </div>

      <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 leading-7 text-slate-700 shadow-sm sm:p-8">
        <p>
          NextBlog is a small learning project built to practice the foundations
          of Next.js. It uses the Pages Router, shared layouts, and Tailwind CSS
          to create a clean, responsive website.
        </p>
        <p>
          I am a student developer focused on front-end fundamentals: routing,
          reusable components, and accessible interfaces. This assignment is a
          chance to put file-based pages, dynamic routes, and static generation
          into one working app.
        </p>
        <p>
          The blog section uses dummy posts stored in a local array. Each post
          is pre-rendered with <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">getStaticPaths</code>{" "}
          and <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">getStaticProps</code>, so every
          article has its own URL and page.
        </p>
      </div>
    </section>
  );
}
