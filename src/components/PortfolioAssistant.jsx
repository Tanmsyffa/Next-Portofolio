import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Send, ArrowUpRight, MessageSquare } from "lucide-react";
import { navigateToSection } from "@/lib/sectionNav";
import {
  personalInfo,
  education,
  experiences,
  certifications,
  projects,
  skillCategories,
} from "@/data/portfolioData";
import { technicalNotes } from "@/data/notesData";

const STARTER_QUESTIONS = [
  "Pernah magang di mana?",
  "Apa saja sertifikat yang pernah diraih?",
  "Proyek AI apa saja yang pernah dibuat?",
  "Bisa membuat aplikasi Android?",
  "Apa stack utama untuk web?",
  "Bagaimana cara menghubungi atau melihat CV?",
];

function answerFromPortfolioData(rawQuestion) {
  const q = rawQuestion.trim().toLowerCase();
  if (!q) return null;

  const directProject = projects.find(
    (p) =>
      q.includes(p.id.toLowerCase()) ||
      q.includes(p.title.split(" (")[0].toLowerCase())
  );
  if (directProject) {
    const note = technicalNotes.find((n) => n.relatedProjectId === directProject.id);
    const links = [{ label: `Studi Kasus ${directProject.title}`, href: `/proyek/${directProject.id}` }];
    if (note) {
      links.push({ label: "Baca Catatan Teknis", href: `/tulisan/${note.slug}` });
    }
    return {
      text: `${directProject.title} (${directProject.category}, ${directProject.year}): ${directProject.description} Teknologi: ${directProject.tags.join(", ")}.`,
      links,
    };
  }

  if (/(magang|intern|pengalaman|kerja|dpr|pustekinfo|experience)/.test(q)) {
    const intern = experiences[0];
    return {
      text: `Sultan menjalani ${intern.type} sebagai ${intern.title} di ${intern.scope} (${intern.period}). ${intern.description} Selain itu, sejak 2023 aktif membangun proyek web full-stack dan Android secara independen maupun akademis.`,
      links: [
        { label: "Studi Kasus SIKERJA", href: "/proyek/sikerja" },
        { label: "Lihat CV Lengkap", href: "/cv" },
      ],
    };
  }

  if (/(sertifikat|sertifikasi|certificate|kredensial|kompetensi|hacktiv8|webinar)/.test(q)) {
    return {
      text: `Terdapat ${certifications.length} sertifikat resmi yang dilampirkan di portofolio, antara lain: ${certifications
        .map((c) => `${c.title} (${c.issuer}, ${c.year})`)
        .join("; ")}.`,
      links: [
        { label: "Lihat Daftar Sertifikat", href: "/", section: "tentang" },
        { label: "Lihat CV", href: "/cv" },
      ],
    };
  }

  if (/(kuliah|kampus|pendidikan|universitas|jurusan|budi luhur|education)/.test(q)) {
    return {
      text: `Sultan menempuh pendidikan ${education.degree} di ${education.institution} (${education.period}). ${education.description}`,
      links: [{ label: "Bagian Tentang Saya", href: "/", section: "tentang" }],
    };
  }

  if (/\b(ai|ml|whisper|gemini|machine learning|deep learning|ocr|knn)\b/.test(q)) {
    const aiProjects = projects.filter((p) =>
      p.tags.some((t) =>
        /(ai|ml|deep learning|knn|tesseract)/i.test(t)
      )
    );
    return {
      text: `Ada ${aiProjects.length} proyek dengan integrasi AI/ML di portofolio ini: ${aiProjects
        .map((p) => p.title)
        .join(", ")}.`,
      links: aiProjects.slice(0, 4).map((p) => ({
        label: p.title,
        href: `/proyek/${p.id}`,
      })),
    };
  }

  if (/(android|mobile|flutter|java|hp|aplikasi mobile)/.test(q)) {
    const mobileProjects = projects.filter((p) => p.category === "Android");
    return {
      text: `Ya, Sultan mengembangkan aplikasi Android native menggunakan Java di Android Studio serta lintas platform menggunakan Flutter & Dart. Terdapat ${mobileProjects.length} proyek Android di portofolio: ${mobileProjects
        .map((p) => p.title)
        .join(", ")}.`,
      links: mobileProjects.map((p) => ({
        label: p.title,
        href: `/proyek/${p.id}`,
      })),
    };
  }

  if (/(kontak|hubungi|email|cv|resume|lokasi|jakarta|open to work|freelance|hire)/.test(q)) {
    return {
      text: `Status saat ini: ${personalInfo.status} (berlokasi di ${personalInfo.location}). Kamu bisa menghubungi langsung lewat email ${personalInfo.contact.email} atau mengisi form di bagian Kontak. CV ATS siap cetak PDF tersedia di /cv.`,
      links: [
        { label: "Buka Halaman CV", href: "/cv" },
        { label: "Menuju Form Kontak", href: "/", section: "kontak" },
      ],
    };
  }

  if (/(skill|keahlian|stack|bahasa|teknologi|next|react|laravel|python|supabase|mysql|mongodb|docker)/.test(q)) {
    const matchedProjects = projects.filter((p) =>
      p.tags.some((t) => q.includes(t.toLowerCase().split(" ")[0]))
    );
    const summary = skillCategories
      .map((c) => `${c.title}: ${c.skills.map((s) => s.name).join(", ")}`)
      .join(" | ");
    return {
      text:
        matchedProjects.length > 0
          ? `Teknologi yang ditanyakan digunakan pada ${matchedProjects.length} proyek nyata: ${matchedProjects
              .map((p) => p.title)
              .join(", ")}. Ringkasan lengkap: ${summary}.`
          : `Keahlian utama Sultan mencakup ${summary}.`,
      links:
        matchedProjects.length > 0
          ? matchedProjects.slice(0, 4).map((p) => ({
              label: p.title,
              href: `/proyek/${p.id}`,
            }))
          : [{ label: "Lihat Kemampuan Teknis", href: "/", section: "kemampuan" }],
    };
  }

  if (/(proyek|project|terbaik|pilihan|portofolio|karya)/.test(q)) {
    const featured = projects.filter((p) => p.featured);
    return {
      text: `Terdapat total ${projects.length} proyek nyata (${featured.length} proyek pilihan): ${featured
        .map((p) => p.title)
        .join(", ")}.`,
      links: featured.slice(0, 4).map((p) => ({
        label: p.title,
        href: `/proyek/${p.id}`,
      })),
    };
  }

  // Honest fallback: never fabricate facts not present in portfolioData.js / notesData.js
  return {
    text: `Informasi spesifik untuk pertanyaan "${rawQuestion.trim()}" belum tercatat di data portofolio ini. Silakan tanyakan langsung lewat form Kontak atau email ${personalInfo.contact.email}.`,
    links: [
      { label: "Kirim Pertanyaan via Kontak", href: "/", section: "kontak" },
      { label: "Lihat Semua Proyek", href: "/", section: "proyek" },
    ],
  };
}

export default function PortfolioAssistant() {
  const router = useRouter();
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      id: "intro",
      role: "assistant",
      text: "Tanyakan apa saja mengenai latar belakang, pengalaman magang, proyek, atau stack Sultan. Seluruh jawaban diambil langsung dari data nyata portofolio ini tanpa mengarang.",
      links: [],
    },
  ]);

  const ask = (qText) => {
    const cleaned = qText.trim();
    if (!cleaned) return;
    const reply = answerFromPortfolioData(cleaned);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: cleaned, links: [] },
      { id: `a-${Date.now() + 1}`, role: "assistant", text: reply.text, links: reply.links },
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = question;
    setQuestion("");
    ask(q);
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
          Tanya Tentang Sultan (Berbasis Data Portofolio)
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
          Pencarian jawaban instan 100% lokal dari fakta proyek, pengalaman, dan catatan teknis tanpa halusinasi.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {STARTER_QUESTIONS.map((starter) => (
          <button
            key={starter}
            type="button"
            onClick={() => ask(starter)}
            className="min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-xl border border-foreground/[0.08] bg-card/60 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground/20 active:scale-[0.98] transition-all text-left"
          >
            {starter}
          </button>
        ))}
      </div>

      <div className="spatial-panel rounded-2xl overflow-hidden flex flex-col">
        <div className="relative z-10 p-4 sm:p-6 space-y-4 max-h-[420px] overflow-y-auto overscroll-contain">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.role === "user" ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`max-w-[90%] sm:max-w-[80%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-foreground text-background font-medium"
                    : "border border-foreground/[0.08] bg-foreground/[0.03] text-foreground"
                }`}
              >
                {msg.role === "assistant" && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground mb-1.5">
                    <MessageSquare className="w-3 h-3" aria-hidden="true" />
                    <span>Ringkasan Portofolio</span>
                  </span>
                )}
                <p>{msg.text}</p>

                {msg.links && msg.links.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3 pt-2.5 border-t border-foreground/[0.07]">
                    {msg.links.map((item) => (
                      <Link
                        key={`${msg.id}-${item.label}-${item.href}`}
                        href={item.href}
                        onClick={
                          item.section
                            ? (e) => {
                                e.preventDefault();
                                navigateToSection(router, item.section);
                              }
                            : undefined
                        }
                        className="min-h-[44px] sm:min-h-[34px] inline-flex items-center gap-1 px-3 sm:px-2.5 rounded-lg border border-foreground/[0.1] bg-card/70 text-xs sm:text-[11px] font-medium text-foreground hover:bg-foreground hover:text-background transition-colors"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative z-10 flex items-center gap-2 p-3 sm:p-4 border-t border-foreground/[0.08] bg-foreground/[0.02]"
        >
          <label htmlFor="portfolio-qa-input" className="sr-only">
            Tulis pertanyaan seputar portofolio Sultan
          </label>
          <input
            id="portfolio-qa-input"
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Tanyakan pengalaman, proyek AI, Android, atau kontak..."
            className="flex-1 min-h-[44px] px-3.5 rounded-xl border border-foreground/45 dark:border-foreground/40 bg-background/70 text-base sm:text-sm text-foreground placeholder:text-muted-foreground hover:border-foreground/65 transition-colors"
          />
          <button
            type="submit"
            aria-label="Kirim pertanyaan"
            className="min-w-[44px] min-h-[44px] px-4 rounded-xl bg-foreground text-background text-xs font-medium inline-flex items-center justify-center gap-1.5 hover:opacity-90 active:scale-[0.98] transition-all shrink-0"
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Tanya</span>
          </button>
        </form>
      </div>
    </div>
  );
}
