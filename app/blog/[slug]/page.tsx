import {
  BlogBlock,
  blogPosts,
  getPostBySlug,
  readingTime,
} from "@/data/blog-posts";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const index = blogPosts.findIndex((p) => p.slug === post.slug);
  const next = blogPosts[(index + 1) % blogPosts.length];

  return (
    <article className="w-full bg-slateBg text-slateText">
      <div className="max-w-screen-2xl mx-auto px-5 lg:px-16 pt-6 pb-20 lg:pt-10 lg:pb-28">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium opacity-70 hover:opacity-100 transition-opacity lg:pl-10"
        >
          <ArrowLeft className="w-4 h-4" /> All posts
        </Link>

        <header className="mt-10 lg:pl-10 max-w-[1000px] opacity-0 animate-[fadeInBlur_0.6s_ease-out_0.2s_forwards]">
          <div className="flex flex-wrap items-center gap-4 text-[12px] font-medium uppercase tracking-tight opacity-60">
            <span>{post.category}</span>
            <span className="rotate-[50deg]">|</span>
            <span>{post.company}</span>
            <span className="rotate-[50deg]">|</span>
            <span>{readingTime(post)} min read</span>
          </div>
          <h1 className="mt-5 text-[40px] md:text-[56px] lg:text-[72px] leading-[1.05] font-medium tracking-tight">
            {post.title}
          </h1>
          <p className="mt-6 text-lg lg:text-xl opacity-70 leading-relaxed max-w-[760px]">
            {post.excerpt}
          </p>
        </header>

        <div className="mt-14 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:pl-10 opacity-0 animate-[fadeIn_0.6s_ease-out_0.5s_forwards]">
          <aside className="lg:col-span-3 lg:order-2">
            <div className="lg:sticky lg:top-10 flex flex-col gap-8 border-t border-slateText/15 pt-6">
              {post.highlight && (
                <div>
                  <div className="text-5xl font-medium tracking-tight">
                    {post.highlight.value}
                  </div>
                  <div className="mt-1 text-sm opacity-60">
                    {post.highlight.label}
                  </div>
                </div>
              )}
              <div>
                <div className="text-base font-semibold mb-3">Stack</div>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[12px] font-medium px-3 py-1 rounded-full border border-slateText/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8 lg:order-1 max-w-[720px]">
            {post.content.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>
        </div>

        <Link
          href={`/blog/${next.slug}`}
          className="group mt-24 lg:mt-32 block border-t border-slateText/15 pt-10 lg:pl-10"
        >
          <span className="text-[12px] font-medium uppercase tracking-tight opacity-60">
            Next post
          </span>
          <span className="mt-3 flex items-center gap-4 text-3xl lg:text-5xl font-medium tracking-tight">
            {next.title}
            <ArrowRight className="w-8 h-8 shrink-0 transition-transform duration-300 group-hover:translate-x-2" />
          </span>
        </Link>
      </div>
    </article>
  );
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="mt-14 mb-4 text-2xl lg:text-3xl font-medium tracking-tight">
          {block.text}
        </h2>
      );
    case "p":
      return (
        <p className="mt-5 text-lg leading-[1.75] opacity-85">{block.text}</p>
      );
    case "ul":
      return (
        <ul className="mt-5 flex flex-col gap-3 text-lg leading-[1.6]">
          {block.items.map((item) => (
            <li key={item} className="flex gap-4">
              <span className="mt-[0.7em] h-[2px] w-3 shrink-0 bg-slateText/50" />
              <span className="opacity-85">{item}</span>
            </li>
          ))}
        </ul>
      );
    case "callout":
      return (
        <div className="mt-10 rounded-2xl bg-[#EBE8E2] p-6 lg:p-8">
          <div className="text-[12px] font-semibold uppercase tracking-tight opacity-60">
            {block.label}
          </div>
          <p className="mt-3 text-lg leading-[1.7]">{block.text}</p>
        </div>
      );
  }
}
