export const posts = [
  {
    id: "1",
    title: "Getting Started with Next.js",
    excerpt:
      "Learn how file-based routing, pages, and the Next.js project structure work together.",
    date: "December 10, 2026",
    author: "Alex Rivera",
    content:
      "Next.js makes it easy to build React applications with a clear project structure. Each file in the pages folder becomes a route automatically. For example, pages/about.js maps to /about, and pages/contact.js maps to /contact. This file-based routing keeps navigation simple and predictable as the app grows.",
  },
  {
    id: "2",
    title: "Understanding Dynamic Routes",
    excerpt:
      "See how square-bracket filenames create pages that load different content from a URL parameter.",
    date: "December 12, 2026",
    author: "Alex Rivera",
    content:
      "Dynamic routes let one page template serve many URLs. A file named pages/blog/[id].js can render /blog/1, /blog/2, and /blog/3. Combined with getStaticPaths and getStaticProps, Next.js can pre-build each blog post at compile time so visitors get fast, static pages.",
  },
  {
    id: "3",
    title: "Building a Shared Layout",
    excerpt:
      "Wrap every page with a header, navigation, and footer for a consistent site experience.",
    date: "December 15, 2026",
    author: "Alex Rivera",
    content:
      "A shared layout keeps the header and footer consistent across Home, About, Contact, and Blog pages. In the Pages Router, pages/_app.js is the right place to wrap every page with that layout. Highlighting the active navigation link also helps visitors know where they are.",
  },
];

export function getPostById(id) {
  return posts.find((post) => post.id === id);
}
