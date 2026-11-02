import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getMDXComponents } from "@/components/mdx/mdx-components";
import { getContentBySlug, getContentSlugs } from "@/lib/content";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button-link";
import { absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return getContentSlugs("program").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { meta } = getContentBySlug("program", slug);
    return {
      title: `${meta.title} (${meta.category})`,
      description: meta.description,
      alternates: { canonical: absoluteUrl(`/program/${meta.slug}`) },
      openGraph: {
        title: `${meta.title} | Sabda Academy`,
        description: meta.description,
        url: absoluteUrl(`/program/${meta.slug}`),
        type: "website",
      },
    };
  } catch {
    return {};
  }
}

export default async function ProgramDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  try {
    const { meta, source } = getContentBySlug("program", slug);
    return (
      <div className="mx-auto max-w-4xl px-5 py-16">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Course",
            name: meta.title,
            description: meta.description,
            provider: {
              "@type": "EducationalOrganization",
              name: "Sabda Academy",
              url: absoluteUrl("/"),
            },
            url: absoluteUrl(`/program/${meta.slug}`),
          }}
        />

        <Link href="/program" className="focus-ring inline-block font-bold text-blue-700">
          &larr; Kembali ke semua program
        </Link>

        <header className="mt-8 border-b border-slate-200 pb-8">
          <span className="inline-block rounded-full bg-blue-100 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-blue-800">
            {meta.category}
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold text-ink sm:text-5xl">
            {meta.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">{meta.description}</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <ButtonLink href="/daftar-trial">Daftar Trial Class Program Ini</ButtonLink>
            <ButtonLink href="/kontak" variant="secondary">
              Tanya via Kontak
            </ButtonLink>
          </div>
        </header>

        <article className="prose prose-slate max-w-none pt-10 prose-headings:font-display prose-headings:text-ink">
          <MDXRemote
            source={source}
            components={getMDXComponents({})}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
              },
            }}
          />
        </article>

        <aside className="mt-16 overflow-hidden rounded-3xl bg-ink p-8 text-white sm:p-10">
          <div className="max-w-xl">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-yellow-300">
              Mulai dari satu langkah
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
              Tertarik mengajak anak mencoba kelas {meta.title}?
            </h2>
            <p className="mt-4 leading-7 text-blue-100">
              Ikuti sesi trial class untuk merasakan interaksi belajar bersama mentor dan melihat
              minat serta kesiapan si kecil sebelum memulai program penuh.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <ButtonLink href="/daftar-trial" variant="accent">
                Daftar Trial Class Sekarang
              </ButtonLink>
              <ButtonLink
                href="/program"
                variant="secondary"
                className="border-white/20 text-white hover:bg-white/10"
              >
                Lihat Program Lain
              </ButtonLink>
            </div>
          </div>
        </aside>
      </div>
    );
  } catch {
    notFound();
  }
}
