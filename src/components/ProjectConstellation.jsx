import React, { useState, useMemo, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, RotateCcw, BookOpen } from "lucide-react";
import { projects } from "@/data/portfolioData";
import { technicalNotes } from "@/data/notesData";

const TECH_GROUPS = [
  { id: "tech-nextjs", label: "Next.js", match: ["Next.js", "Next.js 15"] },
  { id: "tech-ts", label: "TypeScript", match: ["TypeScript"] },
  { id: "tech-react", label: "React", match: ["React"] },
  { id: "tech-tailwind", label: "Tailwind", match: ["Tailwind CSS"] },
  { id: "tech-laravel", label: "Laravel / PHP", match: ["Laravel", "PHP"] },
  { id: "tech-node", label: "Node.js", match: ["Node.js", "Express.js"] },
  { id: "tech-python", label: "Python / ML", match: ["Python", "Python ML", "Deep Learning", "KNN"] },
  { id: "tech-ai", label: "Gemini & Whisper", match: ["Gemini AI", "Whisper AI", "ML Kit"] },
  { id: "tech-flutter", label: "Flutter", match: ["Flutter", "Dart"] },
  { id: "tech-java", label: "Java / Android", match: ["Java", "Android Studio"] },
  { id: "tech-data", label: "SQL / NoSQL", match: ["MySQL", "Supabase", "MongoDB"] },
  { id: "tech-docker", label: "Docker / Three", match: ["Docker", "Three.js"] },
];

const WIDTH = 920;
const HEIGHT = 560;
const CX = WIDTH / 2;
const CY = HEIGHT / 2;

function buildInitialGraph() {
  const techNodes = TECH_GROUPS.map((tg, i) => {
    const angle = (i / TECH_GROUPS.length) * Math.PI * 2 - Math.PI / 2;
    return {
      id: tg.id,
      type: "tech",
      label: tg.label,
      match: tg.match,
      x: CX + Math.cos(angle) * 145,
      y: CY + Math.sin(angle) * 115,
    };
  });

  const projectNodes = projects.map((p, i) => {
    const angle = (i / projects.length) * Math.PI * 2 - Math.PI / 2;
    return {
      id: `proj-${p.id}`,
      projectId: p.id,
      type: "project",
      label: p.title.split(" (")[0],
      fullTitle: p.title,
      category: p.category,
      year: p.year,
      project: p,
      x: CX + Math.cos(angle) * 355,
      y: CY + Math.sin(angle) * 235,
    };
  });

  const edges = [];
  for (const pNode of projectNodes) {
    for (const tNode of techNodes) {
      const linked = pNode.project.tags.some((tag) =>
        tNode.match.some((m) => tag.toLowerCase().includes(m.toLowerCase()))
      );
      if (linked) {
        edges.push({ from: pNode.id, to: tNode.id });
      }
    }
  }

  return { nodes: [...techNodes, ...projectNodes], edges };
}

export default function ProjectConstellation() {
  const initial = useMemo(() => buildInitialGraph(), []);
  const [nodes, setNodes] = useState(initial.nodes);
  const [selectedId, setSelectedId] = useState("proj-sikerja");
  const [hoveredId, setHoveredId] = useState(null);
  const [draggingId, setDraggingId] = useState(null);
  const svgRef = useRef(null);

  const activeId = hoveredId || selectedId;

  const nodeMap = useMemo(() => {
    const map = {};
    for (const n of nodes) map[n.id] = n;
    return map;
  }, [nodes]);

  const connectedSet = useMemo(() => {
    const set = new Set();
    if (!activeId) return set;
    set.add(activeId);
    for (const e of initial.edges) {
      if (e.from === activeId) set.add(e.to);
      if (e.to === activeId) set.add(e.from);
    }
    return set;
  }, [activeId, initial.edges]);

  const selectedNode = nodeMap[selectedId] || nodes[0];

  const relatedToSelected = useMemo(() => {
    if (!selectedNode) return [];
    const ids = new Set();
    for (const e of initial.edges) {
      if (e.from === selectedNode.id) ids.add(e.to);
      if (e.to === selectedNode.id) ids.add(e.from);
    }
    return Array.from(ids).map((id) => nodeMap[id]).filter(Boolean);
  }, [selectedNode, initial.edges, nodeMap]);

  const relatedNote = useMemo(() => {
    if (!selectedNode || selectedNode.type !== "project") return null;
    return technicalNotes.find((n) => n.relatedProjectId === selectedNode.projectId) || null;
  }, [selectedNode]);

  const toSvgCoords = (clientX, clientY) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * WIDTH;
    const y = ((clientY - rect.top) / rect.height) * HEIGHT;
    return {
      x: Math.max(48, Math.min(WIDTH - 48, x)),
      y: Math.max(32, Math.min(HEIGHT - 32, y)),
    };
  };

  const handlePointerMove = (e) => {
    if (!draggingId) return;
    const pt = toSvgCoords(e.clientX, e.clientY);
    if (!pt) return;
    setNodes((prev) =>
      prev.map((n) => (n.id === draggingId ? { ...n, x: pt.x, y: pt.y } : n))
    );
  };

  const handlePointerUp = () => {
    setDraggingId(null);
  };

  const handleReset = () => {
    setNodes(buildInitialGraph().nodes);
  };

  const techList = nodes.filter((n) => n.type === "tech");
  const projectList = nodes.filter((n) => n.type === "project");

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
            Peta Relasi {projects.length} Proyek &amp; Teknologi
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Seret node di desktop, atau ketuk teknologi maupun proyek untuk melihat keterhubungan nyatanya.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="min-h-[44px] sm:min-h-[38px] self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 rounded-xl border border-foreground/[0.08] bg-card/60 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset Posisi</span>
        </button>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
        {techList.map((tech) => {
          const isSelected = selectedId === tech.id;
          return (
            <button
              key={tech.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(tech.id)}
              className={`min-h-[44px] sm:min-h-[34px] px-3 rounded-xl text-xs font-medium whitespace-nowrap border transition-colors shrink-0 ${
                isSelected
                  ? "bg-foreground text-background border-foreground"
                  : "border-foreground/[0.08] bg-card/55 text-muted-foreground hover:text-foreground hover:border-foreground/20"
              }`}
            >
              {tech.label}
            </button>
          );
        })}
      </div>

      <div className="lg:hidden">
        <p className="text-[11px] font-medium text-muted-foreground mb-1.5">
          Pilih proyek secara cepat ({projectList.length})
        </p>
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
          {projectList.map((proj) => {
            const isSelected = selectedId === proj.id;
            return (
              <button
                key={proj.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(proj.id)}
                className={`min-h-[44px] sm:min-h-[36px] px-3 rounded-xl text-xs font-medium whitespace-nowrap border transition-colors shrink-0 ${
                  isSelected
                    ? "bg-foreground text-background border-foreground"
                    : "border-foreground/[0.08] bg-foreground/[0.03] text-muted-foreground hover:text-foreground hover:border-foreground/20"
                }`}
              >
                {proj.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
        <div className="lg:col-span-8 spatial-panel rounded-2xl p-2 sm:p-4 overflow-hidden">
          <div className="relative z-10 overflow-x-auto no-scrollbar -mx-1 px-1">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
              role="group"
              aria-label={`Diagram interaktif relasi ${projects.length} proyek dan teknologi Sultan Tammam Musyaffa`}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="min-w-[680px] sm:min-w-0 w-full h-auto touch-pan-x touch-pan-y lg:touch-none select-none block"
            >
            <ellipse
              cx={CX}
              cy={CY}
              rx={145}
              ry={115}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.06"
              strokeDasharray="3 5"
            />
            <ellipse
              cx={CX}
              cy={CY}
              rx={355}
              ry={235}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.05"
            />

            {initial.edges.map((edge) => {
              const a = nodeMap[edge.from];
              const b = nodeMap[edge.to];
              if (!a || !b) return null;
              const highlighted =
                activeId && (edge.from === activeId || edge.to === activeId);
              return (
                <line
                  key={`${edge.from}-${edge.to}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke="currentColor"
                  strokeWidth={highlighted ? 1.4 : 0.7}
                  strokeOpacity={highlighted ? 0.55 : activeId ? 0.06 : 0.14}
                />
              );
            })}

            {nodes.map((node) => {
              const isSelected = node.id === selectedId;
              const isConnected = connectedSet.has(node.id);
              const dimmed = activeId && !isConnected;
              const isTech = node.type === "tech";

              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${isTech ? "Teknologi" : "Proyek"}: ${isTech ? node.label : node.fullTitle}`}
                  aria-pressed={isSelected}
                  transform={`translate(${node.x}, ${node.y})`}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    setSelectedId(node.id);
                    if (e.pointerType !== "touch") {
                      setDraggingId(node.id);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedId(node.id);
                    }
                  }}
                  onFocus={() => setHoveredId(node.id)}
                  onBlur={() => setHoveredId(null)}
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  style={{ cursor: draggingId === node.id ? "grabbing" : "pointer" }}
                  opacity={dimmed ? 0.25 : 1}
                >
                  <circle r={18} fill="transparent" />
                  <circle
                    r={isSelected ? (isTech ? 10 : 8.5) : isTech ? 7 : 5.5}
                    fill={isSelected ? "currentColor" : "hsl(var(--card))"}
                    stroke="currentColor"
                    strokeWidth={isSelected ? 2 : isTech ? 1.4 : 1.1}
                    strokeOpacity={isSelected ? 1 : 0.75}
                  />
                  <text
                    y={isTech ? -13 : 17}
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize={isTech ? 11.5 : 10.5}
                    fontWeight={isSelected || isTech ? 600 : 400}
                    fillOpacity={isSelected ? 1 : isTech ? 0.9 : 0.75}
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
          </div>
          <p className="sm:hidden relative z-10 text-[11px] text-muted-foreground text-center pt-2 pb-1">
            Geser peta ke samping atau pilih proyek lewat daftar di atas.
          </p>
        </div>

        <div className="lg:col-span-4 spatial-panel rounded-2xl p-5 sm:p-6">
          {selectedNode && selectedNode.type === "project" ? (
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground mb-3">
                <span className="px-2.5 py-0.5 rounded-lg bg-foreground/[0.06] text-foreground font-medium">
                  {selectedNode.category}
                </span>
                <span className="tabular-nums">{selectedNode.year}</span>
              </div>

              <h3 className="text-base sm:text-lg font-semibold tracking-tight text-foreground mb-2">
                {selectedNode.fullTitle}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                {selectedNode.project.description}
              </p>

              <div className="pt-4 border-t border-foreground/[0.07] mb-5">
                <p className="text-xs font-medium text-foreground mb-2">
                  Terhubung ke teknologi ({relatedToSelected.length})
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {relatedToSelected.map((tn) => (
                    <button
                      key={tn.id}
                      type="button"
                      onClick={() => setSelectedId(tn.id)}
                      className="min-h-[44px] sm:min-h-[32px] px-3 sm:px-2.5 rounded-lg border border-foreground/[0.08] bg-foreground/[0.04] text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors"
                    >
                      {tn.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Link
                  href={`/proyek/${selectedNode.projectId}`}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 rounded-xl bg-foreground text-background text-xs font-medium hover:opacity-90 transition-opacity"
                >
                  <span>Buka Studi Kasus Proyek</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                {relatedNote && (
                  <Link
                    href={`/tulisan/${relatedNote.slug}`}
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 rounded-xl border border-foreground/[0.1] text-xs font-medium text-foreground hover:bg-foreground/[0.06] transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Baca Catatan Teknis</span>
                  </Link>
                )}
              </div>
            </div>
          ) : selectedNode ? (
            <div className="relative z-10">
              <p className="text-xs font-medium text-muted-foreground mb-1">
                Klaster Teknologi
              </p>
              <h3 className="text-lg font-semibold tracking-tight text-foreground mb-1">
                {selectedNode.label}
              </h3>
              <p className="text-xs text-muted-foreground mb-4 tabular-nums">
                Digunakan pada {relatedToSelected.length} proyek nyata:
              </p>

              <div className="space-y-2 max-h-[320px] overflow-y-auto overscroll-contain pr-1">
                {relatedToSelected.map((pn) => (
                  <div
                    key={pn.id}
                    className="rounded-xl border border-foreground/[0.08] bg-foreground/[0.03] p-3 flex items-center justify-between gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedId(pn.id)}
                      className="text-left min-w-0 flex-1"
                    >
                      <p className="text-xs font-semibold text-foreground truncate">
                        {pn.fullTitle}
                      </p>
                      <p className="text-[11px] text-muted-foreground tabular-nums">
                        {pn.category} · {pn.year}
                      </p>
                    </button>
                    <Link
                      href={`/proyek/${pn.projectId}`}
                      aria-label={`Buka ${pn.fullTitle}`}
                      className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-lg inline-flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06] shrink-0"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
