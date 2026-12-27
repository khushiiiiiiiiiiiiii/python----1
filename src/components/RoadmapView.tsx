import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Crown,
  Search,
  RotateCcw,
  Eye,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import {
  ALL_MODULES,
  ALL_TOPICS,
  PYTHON_MODULES,
  DSA_MODULES,
} from "../data/curriculum";
import {
  ASSETS,
  type AcademyProgress,
  type CurriculumTopic,
  type VisualizerId,
} from "../types/academy";
import { CuteArrowRight, CuteBow, SafeImage } from "./PinkMotifs";

type FilterMode = "all" | "python" | "dsa" | "revision" | "completed";

export function RoadmapView({
  progress,
  onSelectTopic,
  onOpenVisualLab,
  onOpenCrownVault,
  onOpenChat,
}: {
  progress: AcademyProgress;
  onSelectTopic: (topic: CurriculumTopic) => void;
  onOpenVisualLab: (tab?: VisualizerId) => void;
  onOpenCrownVault: () => void;
  onOpenChat: () => void;
}) {
  const [filter, setFilter] = useState<FilterMode>("all");
  const [query, setQuery] = useState("");

  const pythonCount = useMemo(
    () => PYTHON_MODULES.reduce((acc, m) => acc + m.topics.length, 0),
    []
  );
  const dsaCount = useMemo(
    () => DSA_MODULES.reduce((acc, m) => acc + m.topics.length, 0),
    []
  );

  const nextTopic = useMemo(() => {
    const firstIncomplete = ALL_TOPICS.find(
      (t) => !progress.completedTopicIds.includes(t.id)
    );
    return firstIncomplete ?? ALL_TOPICS[0];
  }, [progress.completedTopicIds]);

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_MODULES.filter((mod) => {
      if (filter === "python" && mod.track !== "python") return false;
      if (filter === "dsa" && mod.track !== "dsa") return false;
      return true;
    })
      .map((mod) => {
        const topics = mod.topics.filter((t) => {
          if (filter === "revision" && !progress.revisionTopicIds.includes(t.id))
            return false;
          if (filter === "completed" && !progress.completedTopicIds.includes(t.id))
            return false;
          if (q) {
            return (
              t.title.toLowerCase().includes(q) ||
              t.subtitle.toLowerCase().includes(q) ||
              mod.title.toLowerCase().includes(q)
            );
          }
          return true;
        });
        return { ...mod, topics };
      })
      .filter((mod) => mod.topics.length > 0);
  }, [filter, query, progress.revisionTopicIds, progress.completedTopicIds]);

  return (
    <div className="space-y-10 pb-16">
      {/* Dreamy Pink + Anime Professor Hero */}
      <section className="relative overflow-hidden border-b border-pink-200/80">
        <div className="absolute inset-0 z-0">
          <SafeImage
            src={ASSETS.animeSorcererBg}
            alt="Pastel pink sakura anime professor mentor backdrop"
            className="h-full w-full object-cover object-[78%_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#fff3f8]/95 via-[#fff3f8]/82 to-[#fff3f8]/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#fff2f8] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-12 lg:py-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-barbie-600 mb-3">
              <CuteBow className="w-6 h-4" />
              <span>Your Personal Python Professor &amp; DSA Mentor</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.08] tracking-tight text-berry-950">
              Master Python &amp; DSA from{" "}
              <span className="italic text-barbie-600">zero</span> to royal
              confidence
            </h1>

            <p className="mt-4 text-base text-rose-ink leading-relaxed max-w-xl">
              Complete 7-module Python curriculum, all 57 Data Structures &amp;
              Algorithms topics, step-by-step interactive visualizers, 10 guided
              exercises per topic, and a sparkling virtual crown every time you
              master a lesson.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectTopic(nextTopic)}
                className="inline-flex items-center gap-2 rounded-2xl bg-barbie-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-pink-500/20 hover:bg-barbie-700 transition-colors whitespace-nowrap shrink-0"
              >
                <BookOpen className="h-4 w-4" />
                {progress.completedTopicIds.length === 0
                  ? "Start Module 1: What is Programming?"
                  : `Continue: ${nextTopic.title}`}
                <CuteArrowRight className="w-5 h-4 text-pink-100" />
              </button>

              <button
                type="button"
                onClick={() => onOpenVisualLab("binary-search")}
                className="inline-flex items-center gap-2 rounded-2xl border border-pink-300 bg-white/90 px-5 py-3.5 text-sm font-semibold text-berry-950 hover:bg-pink-50 transition-colors whitespace-nowrap shrink-0"
              >
                <Eye className="h-4 w-4 text-barbie-600" />
                Open Visual Lab
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width quiet metrics strip below hero */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 -mt-4">
        <div className="pink-surface grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-pink-100 rounded-3xl overflow-hidden">
          <div className="p-5">
            <div className="text-xs text-rose-ink">Python Track</div>
            <div className="font-display text-2xl font-bold text-berry-950 mt-1 tabular-nums">
              7 Modules
            </div>
            <div className="text-xs text-rose-ink mt-0.5 tabular-nums">
              {pythonCount} guided topics
            </div>
          </div>
          <div className="p-5">
            <div className="text-xs text-rose-ink">DSA Mastery Track</div>
            <div className="font-display text-2xl font-bold text-berry-950 mt-1 tabular-nums">
              {dsaCount} Topics
            </div>
            <div className="text-xs text-rose-ink mt-0.5">
              Big-O through Segment Trees
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenCrownVault}
            className="p-5 text-left hover:bg-pink-50/70 transition-colors"
          >
            <div className="text-xs text-rose-ink flex items-center gap-1.5">
              <Crown className="h-3.5 w-3.5 text-amber-500" />
              Virtual Crowns
            </div>
            <div className="font-display text-2xl font-bold text-berry-950 mt-1 tabular-nums">
              {progress.crowns.length} Earned
            </div>
            <div className="text-xs text-barbie-600 mt-0.5">
              Open crown vault →
            </div>
          </button>
          <button
            type="button"
            onClick={onOpenChat}
            className="p-5 text-left hover:bg-pink-50/70 transition-colors"
          >
            <div className="text-xs text-rose-ink">Revision &amp; Help</div>
            <div className="font-display text-2xl font-bold text-berry-950 mt-1 tabular-nums">
              {progress.revisionTopicIds.length} Flagged
            </div>
            <div className="text-xs text-barbie-600 mt-0.5">
              Ask Professor Satoru →
            </div>
          </button>
        </div>
      </section>

      {/* Hierarchical Python + DSA Roadmap */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-barbie-600">
              Complete Hierarchical Curriculum
            </p>
            <h2 className="font-display text-3xl font-bold text-berry-950 mt-1">
              Python &amp; DSA Roadmap
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-rose-ink" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any topic..."
                className="w-full sm:w-56 rounded-xl border border-pink-200 bg-white pl-9 pr-3 py-2 text-sm text-berry-950 placeholder:text-rose-ink/60"
              />
            </div>

            <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-pink-100/80 border border-pink-200">
              {([
                ["all", "All"],
                ["python", "Python"],
                ["dsa", "DSA"],
                ["revision", "Revision"],
                ["completed", "Completed"],
              ] as const).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setFilter(id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    filter === id
                      ? "bg-white text-berry-950 shadow-sm"
                      : "text-rose-ink hover:text-berry-950"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredModules.length === 0 ? (
          <div className="pink-surface rounded-3xl p-10 text-center">
            <p className="font-display text-lg font-semibold text-berry-950">
              No matching topics right now
            </p>
            <p className="mt-1 text-sm text-rose-ink">
              Try switching filters or clearing your search box.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter("all");
                setQuery("");
              }}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-pink-100 px-4 py-2 text-xs font-semibold text-berry-950"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Show All Topics
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredModules.map((mod) => {
              const doneInMod = mod.topics.filter((t) =>
                progress.completedTopicIds.includes(t.id)
              ).length;
              const pct = Math.round((doneInMod / mod.topics.length) * 100);

              return (
                <div
                  key={mod.id}
                  className="pink-surface rounded-3xl p-6 sm:p-7 space-y-5"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-pink-100 pb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-rose-ink">
                        <span className="font-semibold text-barbie-600">
                          {mod.track === "python"
                            ? `Python Module ${mod.number}`
                            : `DSA Chapter ${mod.number}`}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Prereq: {mod.prerequisites.join(", ")}</span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-berry-950">
                        {mod.title}
                      </h3>
                      <p className="text-sm text-rose-ink max-w-2xl">
                        {mod.description}
                      </p>
                    </div>

                    <div className="shrink-0 text-left md:text-right">
                      <div className="text-xs text-rose-ink flex md:justify-end items-center gap-1.5">
                        <Crown className="h-3.5 w-3.5 text-amber-500" />
                        <span>{mod.tiaraTitle}</span>
                      </div>
                      <div className="mt-1 font-mono-num text-sm font-bold text-berry-950">
                        {doneInMod} / {mod.topics.length} mastered ({pct}%)
                      </div>
                      <div className="mt-1.5 h-2 w-40 rounded-full bg-pink-100 overflow-hidden md:ml-auto">
                        <div
                          className="h-full rounded-full bg-barbie-600 transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {mod.topics.map((topic) => {
                      const isDone = progress.completedTopicIds.includes(topic.id);
                      const isRev = progress.revisionTopicIds.includes(topic.id);

                      return (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => onSelectTopic(topic)}
                          className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                            isDone
                              ? "border-amber-200 bg-amber-50/40 hover:border-amber-300"
                              : isRev
                                ? "border-rose-300 bg-rose-50/60"
                                : "border-pink-200 bg-[#fff9fc] hover:border-barbie-400 hover:bg-white"
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 text-[11px] text-rose-ink">
                              <span className="font-mono-num">
                                {mod.number}.{topic.order} · {topic.difficulty}
                              </span>
                              {isDone ? (
                                <span className="inline-flex items-center gap-1 text-amber-700 font-semibold">
                                  <Crown className="h-3.5 w-3.5 text-amber-500" />
                                  Done
                                </span>
                              ) : isRev ? (
                                <span className="text-rose-700 font-semibold">
                                  Revise
                                </span>
                              ) : topic.hasBuiltInLesson ? (
                                <span className="text-barbie-600 font-semibold">
                                  Interactive
                                </span>
                              ) : null}
                            </div>
                            <h4 className="mt-1.5 font-semibold text-sm text-berry-950 group-hover:text-barbie-600 transition-colors">
                              {topic.title}
                            </h4>
                            <p className="mt-1 text-xs text-rose-ink leading-relaxed line-clamp-2">
                              {topic.subtitle}
                            </p>
                          </div>

                          <div className="mt-3 pt-2.5 border-t border-pink-100/80 flex items-center justify-between text-[11px] text-rose-ink">
                            <span className="truncate pr-2">
                              {isDone ? (
                                <span className="inline-flex items-center gap-1 text-emerald-700">
                                  <CheckCircle2 className="h-3 w-3" />
                                  {topic.crownTitle}
                                </span>
                              ) : (
                                `${topic.estimatedMinutes} min · ${topic.crownTitle}`
                              )}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 text-barbie-500 shrink-0 transition-transform group-hover:translate-x-0.5" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
