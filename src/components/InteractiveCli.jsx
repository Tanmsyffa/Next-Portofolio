import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { useTheme } from "next-themes";
import { Terminal, X, CornerDownLeft } from "lucide-react";
import {
  personalInfo,
  education,
  certifications,
  projects,
  skillCategories,
} from "@/data/portfolioData";
import { technicalNotes } from "@/data/notesData";
import { trapFocusKeyDown } from "@/lib/focusTrap";
import { VALID_STYLE_IDS, applyPortfolioStyle } from "@/lib/stylesConfig";
import { navigateToSection } from "@/lib/sectionNav";

const HELP_LINES = [
  "Perintah tersedia:",
  "  whoami               Profil singkat & status",
  "  certs                Daftar sertifikat & kredensial resmi",
  "  projects [kategori]  Daftar proyek (opsional: web, dashboard, android)",
  "  open <id>            Buka halaman studi kasus proyek (contoh: open sikerja)",
  "  notes                Daftar catatan teknis",
  "  read <slug>          Buka catatan teknis berdasarkan slug",
  "  skills               Daftar keahlian teknis",
  "  github               Ambil statistik repositori langsung dari GitHub API",
  "  theme <dark|light>   Ganti tema gelap/terang",
  "  style <minimalism|neobrutalism|cinematic|kinetic|editorial|nailong>  Ganti gaya UI & 3D",
  "  3d <terrain|sphere|torus|pause|play>          Atur latar WebGL 3D",
  "  shader               Buka Studio Tema & 3D",
  "  explore              Buka halaman Lab Eksplorasi (/eksplorasi)",
  "  cv                   Buka halaman CV siap cetak PDF (/cv)",
  "  contact              Menuju form kontak",
  "  clear / exit         Bersihkan riwayat / tutup CLI",
];

export default function InteractiveCli() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [entries, setEntries] = useState([
    {
      id: "welcome",
      kind: "system",
      lines: [
        `${personalInfo.brandName} CLI · ketik "help" untuk daftar perintah nyata.`,
      ],
    },
  ]);

  const inputRef = useRef(null);
  const outputRef = useRef(null);
  const lastFocusRef = useRef(null);
  const router = useRouter();
  const { setTheme } = useTheme();

  useEffect(() => {
    const onGlobalKeyDown = (e) => {
      if (e.key !== "`" || e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea") return;
      e.preventDefault();
      setIsOpen((prev) => {
        if (!prev) lastFocusRef.current = document.activeElement;
        return !prev;
      });
    };

    const onOpenCli = () => {
      lastFocusRef.current = document.activeElement;
      setIsOpen(true);
    };

    window.addEventListener("keydown", onGlobalKeyDown);
    window.addEventListener("portfolio:open-cli", onOpenCli);
    return () => {
      window.removeEventListener("keydown", onGlobalKeyDown);
      window.removeEventListener("portfolio:open-cli", onOpenCli);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    document.documentElement.style.overflow = "hidden";
    window.__lenis?.stop();
    const frame = requestAnimationFrame(() => inputRef.current?.focus());

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
      lastFocusRef.current?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [entries, isOpen]);

  const appendEntry = (command, lines, kind = "output") => {
    setEntries((prev) => [
      ...prev,
      ...(command ? [{ id: `cmd-${Date.now()}-${Math.random()}`, kind: "command", lines: [command] }] : []),
      { id: `out-${Date.now()}-${Math.random()}`, kind, lines },
    ]);
  };

  const runCommand = async (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIndex(-1);

    const [cmdRaw, ...args] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = args.join(" ").trim().toLowerCase();

    if (cmd === "clear") {
      setEntries([]);
      return;
    }

    if (cmd === "exit" || cmd === "quit") {
      setIsOpen(false);
      return;
    }

    if (cmd === "help") {
      appendEntry(trimmed, HELP_LINES);
      return;
    }

    if (cmd === "whoami") {
      appendEntry(trimmed, [
        `${personalInfo.name} (${personalInfo.role})`,
        `Pendidikan : ${education.degree} - ${education.institution} (${education.period})`,
        `Lokasi     : ${personalInfo.location}`,
        `Status     : ${personalInfo.status}`,
        `Sertifikat : ${certifications.length} dokumen terverifikasi (ketik "certs")`,
        `Email      : ${personalInfo.contact.email}`,
      ]);
      return;
    }

    if (cmd === "certs") {
      appendEntry(trimmed, [
        `Total ${certifications.length} sertifikat resmi:`,
        ...certifications.map(
          (c, i) => `  ${i + 1}. ${c.title} - ${c.issuer} (${c.date || c.year})`
        ),
      ]);
      return;
    }

    if (cmd === "projects" || cmd === "ls") {
      const filtered = arg
        ? projects.filter(
            (p) =>
              p.category.toLowerCase() === arg ||
              p.tags.some((t) => t.toLowerCase().includes(arg))
          )
        : projects;
      if (filtered.length === 0) {
        appendEntry(trimmed, [`Tidak ada proyek yang cocok dengan "${arg}".`]);
        return;
      }
      appendEntry(
        trimmed,
        [
          `Total ${filtered.length} proyek (ketik "open <id>" untuk membuka):`,
          ...filtered.map(
            (p) => `  ${p.id.padEnd(22)} [${p.category}, ${p.year}] ${p.title}`
          ),
        ]
      );
      return;
    }

    if (cmd === "open") {
      if (!arg) {
        appendEntry(trimmed, ['Gunakan format: open <id> (contoh: "open sikerja").']);
        return;
      }
      const match =
        projects.find((p) => p.id.toLowerCase() === arg) ||
        projects.find(
          (p) => p.id.toLowerCase().includes(arg) || p.title.toLowerCase().includes(arg)
        );
      if (!match) {
        appendEntry(trimmed, [`Proyek "${arg}" tidak ditemukan. Ketik "projects" untuk melihat daftar ID.`]);
        return;
      }
      appendEntry(trimmed, [`Membuka /proyek/${match.id} (${match.title})...`]);
      setIsOpen(false);
      router.push(`/proyek/${match.id}`);
      return;
    }

    if (cmd === "notes") {
      appendEntry(trimmed, [
        `Total ${technicalNotes.length} catatan teknis (ketik "read <slug>" untuk membuka):`,
        ...technicalNotes.map((n) => `  ${n.slug} · ${n.title}`),
      ]);
      return;
    }

    if (cmd === "read") {
      if (!arg) {
        appendEntry(trimmed, ['Gunakan format: read <slug> (ketik "notes" untuk daftar slug).']);
        return;
      }
      const match =
        technicalNotes.find((n) => n.slug.toLowerCase() === arg) ||
        technicalNotes.find((n) => n.slug.toLowerCase().includes(arg));
      if (!match) {
        appendEntry(trimmed, [`Catatan "${arg}" tidak ditemukan.`]);
        return;
      }
      appendEntry(trimmed, [`Membuka /tulisan/${match.slug}...`]);
      setIsOpen(false);
      router.push(`/tulisan/${match.slug}`);
      return;
    }

    if (cmd === "skills") {
      appendEntry(
        trimmed,
        skillCategories.map(
          (cat) => `${cat.title}: ${cat.skills.map((s) => s.name).join(", ")}`
        )
      );
      return;
    }

    if (cmd === "github") {
      appendEntry(trimmed, ["Mengambil data langsung dari /api/github..."]);
      try {
        const res = await fetch("/api/github");
        if (!res.ok) throw new Error("fail");
        const data = await res.json();
        const langs = (data.topLanguages || [])
          .map((l) => `${l.name} ${l.percent}%`)
          .join(", ");
        appendEntry(null, [
          `Akun        : @${data.username} (${data.profileUrl})`,
          `Repo Publik : ${data.publicRepos}`,
          `Total Stars : ${data.totalStars}`,
          `Bahasa      : ${langs || "-"}`,
        ]);
      } catch {
        appendEntry(null, ["Gagal memuat data langsung dari GitHub API saat ini."]);
      }
      return;
    }

    if (cmd === "theme") {
      if (arg === "dark" || arg === "light") {
        setTheme(arg);
        appendEntry(trimmed, [`Tema diubah ke mode ${arg === "dark" ? "gelap" : "terang"}.`]);
      } else {
        appendEntry(trimmed, ['Gunakan: "theme dark" atau "theme light".']);
      }
      return;
    }

    if (cmd === "style") {
      if (VALID_STYLE_IDS.has(arg)) {
        applyPortfolioStyle(arg);
        appendEntry(trimmed, [`Gaya tampilan diubah ke "${arg}".`]);
      } else {
        appendEntry(trimmed, [
          'Gunakan: "style minimalism", "style neobrutalism", "style cinematic", "style kinetic", "style editorial", atau "style nailong".',
        ]);
      }
      return;
    }

    if (cmd === "3d") {
      if (arg === "terrain" || arg === "sphere" || arg === "torus") {
        window.dispatchEvent(new CustomEvent("portfolio:bg-mode", { detail: { mode: arg } }));
        appendEntry(trimmed, [`Geometri 3D diubah ke "${arg}".`]);
      } else if (arg === "pause" || arg === "play") {
        const paused = arg === "pause";
        window.dispatchEvent(new CustomEvent("portfolio:bg-motion", { detail: { paused } }));
        appendEntry(trimmed, [`Animasi latar 3D ${paused ? "dijeda" : "dijalankan"}.`]);
      } else {
        appendEntry(trimmed, ['Gunakan: "3d terrain", "3d sphere", "3d torus", "3d pause", atau "3d play".']);
      }
      return;
    }

    if (cmd === "shader") {
      setIsOpen(false);
      window.dispatchEvent(new CustomEvent("portfolio:open-shader-studio"));
      return;
    }

    if (cmd === "cv") {
      setIsOpen(false);
      router.push("/cv");
      return;
    }

    if (cmd === "explore") {
      setIsOpen(false);
      router.push("/eksplorasi");
      return;
    }

    if (cmd === "contact") {
      setIsOpen(false);
      navigateToSection(router, "kontak");
      return;
    }

    appendEntry(trimmed, [`Perintah "${cmd}" tidak dikenali. Ketik "help" untuk daftar perintah.`]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const val = input;
    setInput("");
    runCommand(val);
  };

  const handleInputKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const nextIdx = Math.min(history.length - 1, historyIndex + 1);
      if (nextIdx >= 0 && history[nextIdx]) {
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIdx = historyIndex - 1;
      if (nextIdx >= 0 && history[nextIdx]) {
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      } else {
        setHistoryIndex(-1);
        setInput("");
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[80] bg-background/85 flex items-end sm:items-center justify-center p-0 sm:p-6"
      onClick={() => setIsOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Portofolio Interactive CLI"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => trapFocusKeyDown(e, e.currentTarget)}
        className="w-full sm:max-w-2xl h-[82dvh] sm:h-[520px] max-h-[calc(100dvh-2rem)] rounded-t-2xl sm:rounded-2xl border border-foreground/[0.12] bg-card shadow-2xl overflow-hidden flex flex-col"
      >
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-foreground/[0.08] bg-foreground/[0.02]">
          <div className="flex items-center gap-2 text-xs font-medium text-foreground">
            <Terminal className="w-4 h-4" aria-hidden="true" />
            <span>{personalInfo.brandName} Interactive CLI</span>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Tutup Interactive CLI"
            className="min-w-[44px] min-h-[44px] sm:min-w-[34px] sm:min-h-[34px] rounded-xl inline-flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div
          ref={outputRef}
          className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-3 text-xs sm:text-[13px] leading-relaxed"
        >
          {entries.map((entry) => (
            <div key={entry.id}>
              {entry.kind === "command" ? (
                <p className="text-foreground font-medium">
                  <span className="text-muted-foreground mr-2">&gt;</span>
                  {entry.lines[0]}
                </p>
              ) : (
                <div className="space-y-0.5 text-muted-foreground whitespace-pre-wrap break-words">
                  {entry.lines.map((line, idx) => (
                    <p key={idx}>{line}</p>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="px-4 py-2 border-t border-foreground/[0.07] flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {["help", "whoami", "style cinematic", "style kinetic", "style nailong", "projects"].map((quick) => (
            <button
              key={quick}
              type="button"
              onClick={() => runCommand(quick)}
              className="min-h-[44px] sm:min-h-[34px] px-3 sm:px-2.5 rounded-lg border border-foreground/[0.08] bg-foreground/[0.03] text-xs sm:text-[11px] font-medium text-muted-foreground hover:text-foreground hover:border-foreground/20 whitespace-nowrap shrink-0 transition-colors"
            >
              {quick}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] border-t border-foreground/[0.08] bg-foreground/[0.02] focus-within:bg-foreground/[0.04] transition-colors"
        >
          <span aria-hidden="true" className="text-sm font-medium text-muted-foreground">
            &gt;
          </span>
          <label htmlFor="cli-command-input" className="sr-only">
            Masukkan perintah CLI
          </label>
          <input
            ref={inputRef}
            id="cli-command-input"
            type="text"
            autoComplete="off"
            spellCheck={false}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder='Ketik perintah (misal "help", "projects", "open sikerja")...'
            className="cmd-search-input flex-1 h-11 sm:h-10 bg-transparent text-base sm:text-sm text-foreground placeholder:text-muted-foreground"
          />
          <button
            type="submit"
            aria-label="Jalankan perintah"
            className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[34px] rounded-xl inline-flex items-center justify-center bg-foreground text-background hover:opacity-90 shrink-0"
          >
            <CornerDownLeft className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
}
