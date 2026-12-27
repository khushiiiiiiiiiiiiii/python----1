import { useState } from "react";
import { Check, Copy, Crown, RotateCcw, ArrowRight } from "lucide-react";
import { ALL_MODULES, ALL_TOPICS, getTopicById } from "../data/curriculum";
import { MASTER_PROFESSOR_PROMPT } from "../data/projectsAndAssessments";
import { ASSETS, type AcademyProgress, type CurriculumTopic } from "../types/academy";
import { SafeImage } from "./PinkMotifs";

export function ProgressView({
  progress,
  onSelectTopic,
  onResetProgress,
}: {
  progress: AcademyProgress;
  onSelectTopic: (t: CurriculumTopic) => void;
  onResetProgress: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const attemptValues = Object.values(progress.exerciseAttempts);
  const passedAttempts = attemptValues.filter((a) => a.passed).length;
  const accuracy =
    attemptValues.length > 0
      ? Math.round((passedAttempts / attemptValues.length) * 100)
      : 0;

  const overallPct = Math.round(
    (progress.completedTopicIds.length / ALL_TOPICS.length) * 100
  );

  const revisionTopics = progress.revisionTopicIds
    .map((id) => getTopicById(id))
    .filter((t): t is CurriculumTopic => Boolean(t));

  const upcoming = ALL_TOPICS.filter(
    (t) => !progress.completedTopicIds.includes(t.id)
  ).slice(0, 6);

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(MASTER_PROFESSOR_PROMPT);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored gracefully
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-8 pb-20">
      {/* Learner Profile Header */}
      <div className="pink-surface rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <SafeImage
            src={ASSETS.studentAvatar}
            alt="PinkPy student avatar wearing golden tiara and pink headphones"
            className="h-16 w-16 rounded-2xl object-cover border-2 border-pink-300 shadow-sm shrink-0"
          />
          <div>
            <p className="text-xs font-semibold text-barbie-600">
              Royal Progress &amp; Revision Dashboard
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-berry-950">
              Your Learning Journey
            </h1>
            <p className="text-xs text-rose-ink mt-0.5 tabular-nums">
              {progress.completedTopicIds.length} / {ALL_TOPICS.length} topics mastered ({overallPct}%)
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onResetProgress}
          className="inline-flex items-center gap-1.5 rounded-xl border border-pink-200 bg-pink-50 px-4 py-2 text-xs font-semibold text-rose-ink hover:text-berry-950 self-start sm:self-center whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Progress
        </button>
      </div>

      {/* KPI Strip */}
      <div className="pink-surface rounded-3xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-pink-100 overflow-hidden">
        <div className="p-5">
          <div className="text-xs text-rose-ink">Topics Mastered</div>
          <div className="font-display text-2xl font-bold text-berry-950 mt-1 tabular-nums">
            {progress.completedTopicIds.length}
          </div>
        </div>
        <div className="p-5">
          <div className="text-xs text-rose-ink flex items-center gap-1">
            <Crown className="h-3.5 w-3.5 text-amber-500" />
            Crowns Collected
          </div>
          <div className="font-display text-2xl font-bold text-berry-950 mt-1 tabular-nums">
            {progress.crowns.length}
          </div>
        </div>
        <div className="p-5">
          <div className="text-xs text-rose-ink">Exercise Accuracy</div>
          <div className="font-display text-2xl font-bold text-berry-950 mt-1 tabular-nums">
            {attemptValues.length ? `${accuracy}%` : "—"}
          </div>
          <div className="text-[11px] text-rose-ink tabular-nums">
            {passedAttempts} / {attemptValues.length} passed
          </div>
        </div>
        <div className="p-5">
          <div className="text-xs text-rose-ink">Revision Queue</div>
          <div className="font-display text-2xl font-bold text-berry-950 mt-1 tabular-nums">
            {revisionTopics.length}
          </div>
        </div>
      </div>

      {/* Module Progress Bars */}
      <div className="pink-surface rounded-3xl p-6 space-y-4">
        <h2 className="font-display text-xl font-bold text-berry-950">
          Module Completion Breakdown
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ALL_MODULES.map((m) => {
            const done = m.topics.filter((t) =>
              progress.completedTopicIds.includes(t.id)
            ).length;
            const pct = Math.round((done / m.topics.length) * 100);
            return (
              <div key={m.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-berry-950 truncate pr-2">
                    {m.track === "python" ? `Py M${m.number}` : `DSA C${m.number}`}: {m.title}
                  </span>
                  <span className="font-mono-num text-rose-ink shrink-0">
                    {done}/{m.topics.length}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-pink-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-barbie-600 transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Revision Queue & Upcoming Recommended */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="pink-surface rounded-3xl p-6 space-y-3">
          <h2 className="font-display text-xl font-bold text-berry-950">
            Topics Flagged for Revision
          </h2>
          {revisionTopics.length === 0 ? (
            <p className="text-sm text-rose-ink">
              Nothing flagged yet. Inside any lesson, tap "Mark for Revision" to add tricky concepts here.
            </p>
          ) : (
            <div className="space-y-2.5">
              {revisionTopics.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectTopic(t)}
                  className="flex w-full items-center justify-between rounded-2xl border border-rose-200 bg-rose-50/70 p-3.5 text-left hover:bg-rose-50"
                >
                  <div>
                    <div className="text-sm font-semibold text-berry-950">
                      {t.title}
                    </div>
                    {progress.weakConcepts[t.id] && (
                      <div className="text-xs text-rose-ink mt-0.5">
                        Note: {progress.weakConcepts[t.id]}
                      </div>
                    )}
                  </div>
                  <ArrowRight className="h-4 w-4 text-barbie-600 shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="pink-surface rounded-3xl p-6 space-y-3">
          <h2 className="font-display text-xl font-bold text-berry-950">
            Recommended Next Up
          </h2>
          <div className="space-y-2.5">
            {upcoming.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTopic(t)}
                className="flex w-full items-center justify-between rounded-2xl border border-pink-200 bg-[#fff9fc] p-3.5 text-left hover:border-barbie-400 hover:bg-white transition-colors"
              >
                <div>
                  <div className="text-sm font-semibold text-berry-950">
                    {t.title}
                  </div>
                  <div className="text-xs text-rose-ink">
                    {t.estimatedMinutes} min · {t.crownTitle}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-barbie-600 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Master Prompt Vault cleanly tucked at the end as requested */}
      <section className="pink-surface rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-barbie-600">
              Saved at the end for easy reuse
            </p>
            <h2 className="font-display text-2xl font-bold text-berry-950 mt-0.5">
              Master AI Professor Prompt Vault (For Claude or Any AI)
            </h2>
          </div>
          <button
            type="button"
            onClick={copyPrompt}
            className="inline-flex items-center gap-1.5 rounded-xl bg-barbie-600 px-4 py-2 text-xs font-semibold text-white hover:bg-barbie-700 transition-colors whitespace-nowrap shrink-0"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied!" : "Copy Master Prompt"}
          </button>
        </div>
        <p className="text-xs text-rose-ink">
          Copy this neatly structured version of your Python + DSA Professor prompt anytime you want to spin up a matching mentor inside Claude.
        </p>
        <pre className="pink-code-surface rounded-2xl p-4 font-mono-num text-[11px] leading-6 whitespace-pre-wrap max-h-72 overflow-y-auto">
          {MASTER_PROFESSOR_PROMPT}
        </pre>
      </section>
    </div>
  );
}
