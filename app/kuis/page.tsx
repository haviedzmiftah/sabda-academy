import type { Metadata } from "next";
import Link from "next/link";
import { ProgramQuiz } from "@/components/quiz/program-quiz";
import { SectionHeading } from "@/components/ui/section-heading";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kuis Rekomendasi Program Belajar Anak",
  description:
    "Cari tahu program koding dan komputer yang paling cocok untuk anak dalam 60 detik. Disesuaikan dengan usia, minat, dan tujuan belajar si kecil.",
  alternates: { canonical: absoluteUrl("/kuis") },
  openGraph: {
    title: "Kuis Rekomendasi Program Belajar Anak | Sabda Academy",
    description:
      "Jawab 4 pertanyaan singkat untuk menemukan kelas komputer atau koding yang paling tepat untuk si kecil.",
    url: absoluteUrl("/kuis"),
    type: "website",
  },
};

export default function QuizPage() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-12 sm:py-16">
      <Link href="/program" className="focus-ring inline-block text-sm font-bold text-blue-700">
        &larr; Lihat Semua Program
      </Link>

      <div className="mt-6 mb-10 text-center">
        <SectionHeading
          align="center"
          eyebrow="Kuis 60 Detik"
          title="Temukan kelas yang paling tepat untuk anak Anda."
          description="Setiap anak unik. Jawab 4 pertanyaan singkat berikut agar kami dapat merekomendasikan program belajar yang paling seru dan bermanfaat bagi si kecil."
        />
      </div>

      <ProgramQuiz />

      <div className="mt-12 text-center text-sm text-slate-500">
        <p>
          Masih ingin bertanya langsung ke tim edukasi kami?{" "}
          <Link href="/kontak" className="font-bold text-blue-700 underline underline-offset-4">
            Hubungi kami melalui WhatsApp
          </Link>
        </p>
      </div>
    </section>
  );
}
