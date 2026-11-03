import Link from "next/link";
import type { Metadata } from "next";
import { getContentList } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Program Belajar",
  description:
    "Jalur belajar teknologi dan coding anak: Scratch Coding, Microsoft Office, dan Web Development berbasis proyek.",
  alternates: { canonical: absoluteUrl("/program") },
};

export default function ProgramPage() {
  const programs = getContentList("program");

  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <SectionHeading
        eyebrow="Program belajar"
        title="Temukan program yang sesuai."
        description="Semua program dirancang berjenjang agar anak belajar dengan menciptakan karya nyata, dibimbing oleh mentor yang suportif."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {programs.map((program) => (
          <article
            key={program.slug}
            className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-card transition-transform duration-200 hover:-translate-y-1"
          >
            <div>
              <span className="inline-block rounded-full bg-orange-100 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-coral">
                {program.category}
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold text-ink">{program.title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{program.description}</p>
            </div>

            <div className="mt-8 border-t border-slate-100 pt-5">
              <Link
                href={`/program/${program.slug}`}
                className="focus-ring inline-flex items-center font-bold text-blue-700 transition hover:text-blue-900"
              >
                Lihat silabus & detail{" "}
                <span className="ml-1.5 transition-transform group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-16 rounded-3xl bg-yellow-100/70 p-8 sm:p-10">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-coral">
          Panduan Memilih Kelas
        </span>
        <h2 className="mt-2 font-display text-2xl font-bold text-ink">Belum yakin memilih program yang cocok?</h2>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600">
          Ikuti kuis rekomendasi 60 detik untuk menemukan kelas yang paling sesuai dengan usia, minat, dan tujuan belajar anak, atau langsung jadwalkan sesi trial bersama mentor kami.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <ButtonLink href="/kuis">Ikuti Kuis Rekomendasi (1 Menit) 🎯</ButtonLink>
          <ButtonLink href="/daftar-trial" variant="secondary">
            Daftar Trial Langsung
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
