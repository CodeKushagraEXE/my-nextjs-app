import Link from "next/link";

const destinations = [
  {
    href: "/about",
    title: "About",
    description: "Learn more about this project and the person behind it.",
  },
  {
    href: "/contact",
    title: "Contact",
    description: "Send a message using the name, email, and message form.",
  },
  {
    href: "/blog",
    title: "Blog",
    description: "Browse three sample posts generated with static routing.",
  },
];

export default function Home() {
  return (
    <section className="space-y-10">
      <div className="rounded-3xl bg-indigo-600 px-6 py-12 text-white shadow-lg sm:px-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-100">
          Getting Started & Routing
        </p>
        <h1 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
          Welcome to NextBlog
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-indigo-100 sm:text-lg">
          This Next.js site demonstrates file-based routing, a shared layout,
          responsive Tailwind styles, and a statically generated blog.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/blog"
            className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
          >
            Read the blog
          </Link>
          <Link
            href="/contact"
            className="rounded-xl border border-white/40 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Contact us
          </Link>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Explore the pages</h2>
        <p className="mt-2 text-slate-600">
          Use the navigation bar or these links to move around the site.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
            >
              <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
              <span className="mt-4 inline-block text-sm font-medium text-indigo-600">
                Visit {item.title} →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
