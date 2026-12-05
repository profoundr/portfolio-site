import { blogPosts, readingTime } from "@/data/blog-posts";
import { ArrowUpRight } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Write-ups of engineering work: offline-first collaboration, frontend performance, and reusable product components.",
};

export default function BlogPage() {
  return (
    <div className="w-full bg-slateBg text-slateText">
      <div className="max-w-screen-2xl mx-auto px-5 lg:px-16 pt-10 pb-20 lg:pt-16 lg:pb-28">
        <div className="lg:pl-10 opacity-0 animate-[fadeInBlur_0.6s_ease-out_0.3s_forwards]">
          <h1 className="text-[56px] md:text-[80px] lg:text-[110px] leading-none font-medium tracking-tight">
            Blog
          </h1>
          <p className="text-base lg:text-xl font-medium mt-8 max-w-[700px] opacity-65 leading-normal tracking-wide">
            Notes on problems I&apos;ve solved: what was broken, what I built,
            and what I&apos;d do again.
          </p>
        </div>

        <ul className="mt-16 lg:mt-24 border-t border-slateText/15 opacity-0 animate-[fadeIn_0.6s_ease-out_0.6s_forwards]">
          {blogPosts.map((post, index) => (
            <li key={post.slug} className="border-b border-slateText/15">
              <Link
                href={`/blog/${post.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-10 lg:py-12 lg:pl-10"
              >
                <div className="lg:col-span-3 flex flex-row lg:flex-col gap-4 lg:gap-2 text-[12px] font-medium uppercase tracking-tight opacity-60">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{post.company}</span>
                  <span>{readingTime(post)} min read</span>
                </div>

                <div className="lg:col-span-6">
                  <span className="text-base font-semibold text-slateGray">
                    {post.category}
                  </span>
                  <h2 className="mt-2 text-3xl lg:text-4xl font-medium leading-tight tracking-tight flex items-start gap-3">
                    <span className="bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[length:0%_2px] bg-[position:0_100%] group-hover:bg-[length:100%_2px] transition-[background-size] duration-500">
                      {post.title}
                    </span>
                    <ArrowUpRight className="w-7 h-7 shrink-0 mt-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </h2>
                  <p className="mt-4 text-base lg:text-lg opacity-70 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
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

                {post.highlight && (
                  <div className="lg:col-span-3 lg:text-right">
                    <div className="text-4xl lg:text-5xl font-medium tracking-tight">
                      {post.highlight.value}
                    </div>
                    <div className="mt-1 text-sm opacity-60">
                      {post.highlight.label}
                    </div>
                  </div>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
