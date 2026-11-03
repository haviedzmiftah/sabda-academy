"use client";

import { useState, useId } from "react";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

interface QuizAnswer {
  ageGroup?: string;
  interest?: string;
  goal?: string;
  experience?: string;
}

interface ProgramRecommendation {
  slug: string;
  name: string;
  category: string;
  duration: string;
  badge: string;
  summary: string;
  whyFit: string[];
  keyOutcomes: string[];
  tools: string;
  defaultAge: number;
}

const PROGRAM_DETAILS: Record<string, ProgramRecommendation> = {
  scratch: {
    slug: "scratch-coding",
    name: "Scratch Coding",
    category: "Usia 7–10 tahun",
    duration: "8 Pertemuan (1x seminggu @ 75–90 menit)",
    badge: "Kreativitas & Logika Pemula",
    summary:
      "Program pengantar logika visual block-coding paling ideal untuk anak-anak pemula. Belajar konsep algoritma sambil menciptakan game dan cerita animasi warna-warni.",
    whyFit: [
      "Menggunakan visual blocks dari MIT sehingga bebas dari frustrasi salah pengetikan sintaks.",
      "Melatih computational thinking melalui media permainan dan animasi yang disukai anak.",
      "Mengarahkan waktu bermain gadget anak menjadi produktif dan penuh karya.",
    ],
    keyOutcomes: [
      "Game menangkap buah & labirin rintangan sendiri",
      "Animasi cerita interaktif dengan suara dan musik",
      "Sertifikat kelulusan & link publik karya yang bisa dimainkan keluarga",
    ],
    tools: "Scratch 3.0 (Gratis di Web Browser)",
    defaultAge: 8,
  },
  office: {
    slug: "microsoft-office",
    name: "Microsoft Office",
    category: "Usia 10–15 tahun",
    duration: "10 Pertemuan (1x seminggu @ 90 menit)",
    badge: "Produktivitas Sekolah Esensial",
    summary:
      "Kuasai keterampilan komputer esensial: Microsoft Word, Excel, dan PowerPoint untuk menyusun makalah rapi, mengolah data nilai, dan membuat slide presentasi memukau.",
    whyFit: [
      "Sangat praktis dan langsung terpakai untuk tugas-tugas sekolah dan karya ilmiah siswa.",
      "Mengajarkan logika formula Excel (SUM, AVERAGE, IF) dan visualisasi grafik.",
      "Melatih kepercayaan diri public speaking dengan teknik desain slide PowerPoint modern.",
    ],
    keyOutcomes: [
      "Makalah sekolah standar akademik dengan Daftar Isi Otomatis 1-klik",
      "Dashboard pencatatan tabungan & rapor interaktif di Excel",
      "Slide pitch deck modern dengan transisi Morph yang memukau",
    ],
    tools: "Microsoft Word, Excel, PowerPoint / Google Docs & Sheets",
    defaultAge: 12,
  },
  web: {
    slug: "web-development",
    name: "Web Development",
    category: "Usia 13–17 tahun",
    duration: "12 Pertemuan (1x seminggu @ 90 menit)",
    badge: "Real-World Coding & Tech Future",
    summary:
      "Beralih ke coding teks sungguhan standar industri. Mempelajari HTML5, CSS3, dan JavaScript untuk membangun website portofolio pribadi yang langsung tayang online di internet.",
    whyFit: [
      "Menggunakan software profesional (Visual Studio Code, Git, GitHub, Vercel).",
      "Menghasilkan website nyata dengan domain publik yang bisa diakses dari smartphone siapa pun.",
      "Fondasi berharga untuk portofolio beasiswa, pendaftaran kuliah, maupun karier di industri teknologi.",
    ],
    keyOutcomes: [
      "Website Link-in-Bio & halaman profil interaktif",
      "Web App interaktif (Interactive Quiz / Todo App)",
      "Website portofolio online live milik siswa sendiri di internet",
    ],
    tools: "VS Code, HTML5, CSS3, JavaScript, Git & GitHub",
    defaultAge: 15,
  },
};

const QUESTIONS = [
  {
    id: "ageGroup",
    stepTitle: "Rentang Usia",
    question: "Berapa usia anak saat ini?",
    description: "Program di Sabda Academy disesuaikan dengan tahap perkembangan kognitif dan motorik anak.",
    options: [
      {
        value: "7-9",
        label: "7 – 9 Tahun (SD Kelas 1–3)",
        caption: "Fase eksplorasi visual, menyukai kartun, game, dan cerita imajinatif.",
        icon: "🌱",
        weights: { scratch: 5, office: 0, web: 0 },
      },
      {
        value: "10-12",
        label: "10 – 12 Tahun (SD Kelas 4–6)",
        caption: "Mulai banyak tugas sekolah, rasa ingin tahu mekanisme gadget meningkat.",
        icon: "🚀",
        weights: { scratch: 2, office: 4, web: 1 },
      },
      {
        value: "13-15",
        label: "13 – 15 Tahun (SMP / MTs)",
        caption: "Fase remaja awal, siap berpikir logis abstrak dan butuh skill praktis.",
        icon: "💡",
        weights: { scratch: 0, office: 3, web: 4 },
      },
      {
        value: "16-17",
        label: "16 – 17 Tahun (SMA / SMK)",
        caption: "Persiapan masa depan kuliah/karier, siap belajar koding teks profesional.",
        icon: "💻",
        weights: { scratch: 0, office: 1, web: 5 },
      },
    ],
  },
  {
    id: "interest",
    stepTitle: "Minat & Karakter",
    question: "Apa aktivitas teknologi yang paling menarik bagi anak?",
    description: "Pilih kecenderungan yang paling sering diperlihatkan si kecil di rumah.",
    options: [
      {
        value: "animation-game",
        label: "Suka bermain game, animasi kartun, atau berimajinasi cerita seru",
        caption: "Ingin tahu bagaimana cara menggerakkan karakter dan membuat game sendiri.",
        icon: "🎮",
        weights: { scratch: 4, office: 0, web: 1 },
      },
      {
        value: "school-productivity",
        label: "Sering memakai komputer untuk mengetik, tugas sekolah, atau makalah",
        caption: "Ingin lebih cepat dan rapi saat membuat tugas, laporan, atau slide presentasi.",
        icon: "📄",
        weights: { scratch: 0, office: 5, web: 1 },
      },
      {
        value: "tech-logic",
        label: "Penasaran cara kerja website, aplikasi smartphone, atau logika coding",
        caption: "Tertarik mencoba mengetik kode sungguhan dan ingin punya website sendiri.",
        icon: "🌐",
        weights: { scratch: 1, office: 1, web: 5 },
      },
    ],
  },
  {
    id: "goal",
    stepTitle: "Harapan Orang Tua",
    question: "Apa tujuan utama Ayah/Bunda mendaftarkan les komputer/coding?",
    description: "Kami akan memprioritaskan kurikulum yang sejalan dengan ekspektasi orang tua.",
    options: [
      {
        value: "reduce-screentime",
        label: "Mengubah screen time pasif menjadi hobi berkarya yang positif",
        caption: "Anak tidak cuma main HP/game, tapi melatih daya pikir kreatif & problem solving.",
        icon: "✨",
        weights: { scratch: 4, office: 1, web: 2 },
      },
      {
        value: "school-success",
        label: "Membantu kemandirian akademik & penguasaan aplikasi komputer sekolah",
        caption: "Agar anak mahir Word, rumus Excel, dan percaya diri presentasi di kelas.",
        icon: "🏆",
        weights: { scratch: 0, office: 5, web: 1 },
      },
      {
        value: "future-skills",
        label: "Mempersiapkan portofolio teknologi & keterampilan digital masa depan",
        caption: "Investasi keahlian masa depan yang berharga untuk kuliah dan dunia profesional.",
        icon: "🎯",
        weights: { scratch: 1, office: 2, web: 5 },
      },
    ],
  },
  {
    id: "experience",
    stepTitle: "Pengalaman Belajar",
    question: "Sejauh mana pengalaman anak dengan komputer saat ini?",
    description: "Semua program kami ramah pemula, namun informasi ini membantu kecepatan belajar.",
    options: [
      {
        value: "beginner",
        label: "Benar-benar pemula, belum pernah belajar coding atau aplikasi Office",
        caption: "Hanya sesekali menggunakan laptop/smartphone untuk browsing santai.",
        icon: "🐣",
        weights: { scratch: 3, office: 3, web: 1 },
      },
      {
        value: "basic",
        label: "Sudah terbiasa mengoperasikan keyboard dan mouse dasar",
        caption: "Pernah mengetik tugas sederhana atau bermain game di komputer.",
        icon: "⌨️",
        weights: { scratch: 2, office: 3, web: 3 },
      },
      {
        value: "curious",
        label: "Sangat antusias, cepat memahami teknologi baru, dan suka eksplorasi",
        caption: "Ingin tantangan baru yang membuat anak tertantang memecahkan masalah.",
        icon: "🔥",
        weights: { scratch: 2, office: 2, web: 4 },
      },
    ],
  },
];

export function ProgramQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer>({});
  const [selectedInStep, setSelectedInStep] = useState<string | null>(null);
  const [result, setResult] = useState<ProgramRecommendation | null>(null);
  const radioGroupId = useId();

  const currentQuestion = QUESTIONS[currentStep];
  const progressPercent = Math.round(((currentStep + 1) / QUESTIONS.length) * 100);

  const calculateResult = (finalAnswers: QuizAnswer) => {
    let scratchScore = 0;
    let officeScore = 0;
    let webScore = 0;

    QUESTIONS.forEach((q) => {
      const selectedValue = finalAnswers[q.id as keyof QuizAnswer];
      const opt = q.options.find((o) => o.value === selectedValue);
      if (opt) {
        scratchScore += opt.weights.scratch;
        officeScore += opt.weights.office;
        webScore += opt.weights.web;
      }
    });

    let bestKey: "scratch" | "office" | "web" = "scratch";
    let highest = scratchScore;

    if (officeScore > highest) {
      bestKey = "office";
      highest = officeScore;
    }
    if (webScore > highest) {
      bestKey = "web";
    }

    const rec = PROGRAM_DETAILS[bestKey];
    setResult(rec);
    trackEvent("quiz_complete", { recommended_program: rec.slug, age_group: finalAnswers.ageGroup });
  };

  const handleSelectOption = (value: string) => {
    setSelectedInStep(value);
  };

  const handleNext = () => {
    if (!selectedInStep) return;

    const newAnswers: QuizAnswer = {
      ...answers,
      [currentQuestion.id]: selectedInStep,
    };
    setAnswers(newAnswers);
    trackEvent("quiz_step", { step: currentStep + 1, question: currentQuestion.id, answer: selectedInStep });

    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep((prev) => prev + 1);
      const nextQ = QUESTIONS[currentStep + 1];
      setSelectedInStep(newAnswers[nextQ.id as keyof QuizAnswer] || null);
    } else {
      calculateResult(newAnswers);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
      const prevQ = QUESTIONS[currentStep - 1];
      setSelectedInStep(answers[prevQ.id as keyof QuizAnswer] || null);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setAnswers({});
    setSelectedInStep(null);
    setResult(null);
    trackEvent("quiz_restart");
  };

  // WhatsApp click handler for results
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
  const getWhatsAppMessage = (rec: ProgramRecommendation) => {
    return [
      `Halo Sabda Academy, saya baru saja menyelesaikan Kuis Rekomendasi di website.`,
      ``,
      `Hasil rekomendasi untuk anak saya adalah: *${rec.name}* (${rec.category}).`,
      `Saya ingin berkonsultasi mengenai jadwal trial class dan ketersediaan mentor. Terima kasih!`,
    ].join("\n");
  };

  if (result) {
    const waUrl = whatsappNumber
      ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(getWhatsAppMessage(result))}`
      : `/kontak`;

    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-10">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-4 py-1.5 text-xs font-bold text-emerald-800">
            <span aria-hidden="true">✓</span> Rekomendasi Paling Cocok
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-ink sm:text-4xl">
            {result.name}
          </h2>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-sm">
            <span className="rounded-full bg-orange-100 px-3 py-1 font-mono font-bold text-coral">
              {result.category}
            </span>
            <span className="text-slate-400">•</span>
            <span className="font-semibold text-slate-600">{result.duration}</span>
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
            {result.summary}
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl bg-canvas p-6">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-ink">
              <span className="text-coral">✦</span> Mengapa Cocok untuk Anak Anda?
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              {result.whyFit.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-yellow-200 text-xs font-bold text-yellow-900">
                    ✓
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-canvas p-6">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-ink">
              <span className="text-blue-700">🚀</span> Output Karya yang Dihasilkan
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              {result.keyOutcomes.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-800">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
            Langkah Selanjutnya
          </p>
          <h4 className="mt-1 font-display text-xl font-bold text-ink">
            Ajak si kecil mencoba sesi Trial Class bersama mentor
          </h4>
          <p className="mt-2 text-sm text-slate-600">
            Satu sesi project singkat untuk melihat langsung antusiasme dan kenyamanan anak sebelum memulai kelas reguler.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={`/daftar-trial?program=${encodeURIComponent(result.name)}&age=${result.defaultAge}`}
              onClick={() => trackEvent("quiz_cta_click", { program: result.slug, action: "trial" })}
              className="focus-ring rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-900"
            >
              Daftar Trial Class {result.name} &rarr;
            </Link>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("quiz_cta_click", { program: result.slug, action: "whatsapp" })}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition hover:bg-slate-100"
            >
              <span className="text-emerald-600">●</span> Konsultasi via WhatsApp
            </a>

            <Link
              href={`/program/${result.slug}`}
              className="focus-ring text-sm font-bold text-blue-700 underline underline-offset-4"
            >
              Pelajari Silabus Lengkap
            </Link>
          </div>
        </div>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={handleRestart}
            className="focus-ring text-xs font-semibold text-slate-500 hover:text-slate-800"
          >
            ← Ulangi Kuis dari Awal
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-10">
      {/* Header & Progress */}
      <div className="border-b border-slate-100 pb-5">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500">
          <span className="font-mono uppercase tracking-wider text-coral">
            Langkah {currentStep + 1} dari {QUESTIONS.length}
          </span>
          <span>{currentQuestion.stepTitle}</span>
        </div>
        {/* Progress Bar */}
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-coral transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="mt-6">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
          {currentQuestion.question}
        </h2>
        <p className="mt-2 text-sm text-slate-600">{currentQuestion.description}</p>

        {/* Options */}
        <div className="mt-6 space-y-3" role="radiogroup" aria-labelledby={radioGroupId}>
          {currentQuestion.options.map((opt) => {
            const isSelected = selectedInStep === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => handleSelectOption(opt.value)}
                className={`focus-ring flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all sm:p-5 ${
                  isSelected
                    ? "border-blue-700 bg-blue-50/70 shadow-sm"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60"
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm sm:h-12 sm:w-12 sm:text-2xl">
                  {opt.icon}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className={`font-display text-base font-bold ${isSelected ? "text-blue-900" : "text-ink"}`}>
                      {opt.label}
                    </p>
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        isSelected
                          ? "border-blue-700 bg-blue-700 text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {isSelected ? "✓" : ""}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-5 text-slate-600 sm:text-sm">
                    {opt.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Nav Actions */}
      <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
        {currentStep > 0 ? (
          <button
            type="button"
            onClick={handleBack}
            className="focus-ring rounded-full px-5 py-2.5 text-sm font-bold text-slate-600 transition hover:bg-slate-100 hover:text-ink"
          >
            ← Kembali
          </button>
        ) : (
          <span />
        )}

        <button
          type="button"
          onClick={handleNext}
          disabled={!selectedInStep}
          className="focus-ring inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {currentStep === QUESTIONS.length - 1 ? "Lihat Rekomendasi 🎯" : "Lanjutkan →"}
        </button>
      </div>
    </div>
  );
}
