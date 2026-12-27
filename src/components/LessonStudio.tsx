import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  Crown,
  Eye,
  HelpCircle,
  Loader2,
  Lock,
  MessageCircleHeart,
  Sparkles,
} from "lucide-react";
import { FEATURED_LESSONS } from "../data/featuredLessons";
import { getAdjacentTopics, getModuleById } from "../data/curriculum";
import type {
  AcademyProgress,
  CurriculumTopic,
  EvaluationResult,
  ExerciseItem,
  LessonContent,
  VisualizerId,
} from "../types/academy";
import { CuteBow } from "./PinkMotifs";

const LEVEL_LABELS: Record<ExerciseItem["level"], string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
  "real-world": "Real-World Challenge",
  logic: "Logic Builder",
};

function ExerciseCard({
  exercise,
  topicTitle,
  savedCode,
  savedPassed,
  onSaveAttempt,
}: {
  exercise: ExerciseItem;
  topicTitle: string;
  savedCode?: string;
  savedPassed?: boolean;
  onSaveAttempt: (exerciseId: string, code: string, passed: boolean, score: number) => void;
}) {
  const [code, setCode] = useState(savedCode ?? exercise.starterCode);
  const [hintStep, setHintStep] = useState(0);
  const [aiHint, setAiHint] = useState<string | null>(null);
  const [hintLoading, setHintLoading] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [evalError, setEvalError] = useState<string | null>(null);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);

  useEffect(() => {
    setCode(savedCode ?? exercise.starterCode);
    setHintStep(0);
    setAiHint(null);
    setShowSolution(false);
    setEvaluation(null);
    setEvalError(null);
  }, [exercise.id, exercise.starterCode, savedCode]);

  const requestEvaluation = async () => {
    if (!code.trim()) {
      setEvalError("Write your attempt first before submitting to Professor Satoru.");
      return;
    }
    setEvaluating(true);
    setEvalError(null);
    try {
      const res = await fetch("/api/professor/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topicTitle,
          exerciseTitle: exercise.title,
          exercisePrompt: exercise.prompt,
          userCode: code,
          referenceSolution: exercise.solution,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Evaluation failed.");
      const result = data.evaluation as EvaluationResult;
      setEvaluation(result);
      onSaveAttempt(exercise.id, code, result.passed, result.score);
    } catch (err) {
      setEvalError(
        err instanceof Error ? err.message : "Could not evaluate right now."
      );
    } finally {
      setEvaluating(false);
    }
  };

  const revealNextHint = async () => {
    if (hintStep < exercise.hints.length) {
      setHintStep((s) => s + 1);
      return;
    }
    setHintLoading(true);
    try {
      const res = await fetch("/api/professor/hint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          exercisePrompt: exercise.prompt,
          userCode: code,
          hintLevel: 3,
        }),
      });
      const data = await res.json();
      if (res.ok && data.hint) setAiHint(data.hint);
    } finally {
      setHintLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-pink-200 bg-[#fff9fc] p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="text-xs text-rose-ink flex items-center gap-2">
            <span className="font-semibold text-barbie-600">
              {LEVEL_LABELS[exercise.level]}
            </span>
            {savedPassed && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Passed
                </span>
              </>
            )}
          </div>
          <h4 className="font-display text-lg font-bold text-berry-950 mt-0.5">
            {exercise.title}
          </h4>
        </div>
      </div>

      <p className="text-sm text-rose-ink leading-relaxed">{exercise.prompt}</p>

      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        rows={6}
        spellCheck={false}
        className="pink-code-surface w-full rounded-2xl p-4 font-mono-num text-xs leading-6 focus:outline-none focus:ring-2 focus:ring-barbie-500"
      />

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={requestEvaluation}
          disabled={evaluating}
          className="inline-flex items-center gap-1.5 rounded-xl bg-barbie-600 px-4 py-2 text-xs font-semibold text-white hover:bg-barbie-700 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
        >
          {evaluating ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <CheckCircle2 className="h-3.5 w-3.5" />
          )}
          {evaluating ? "Reviewing..." : "Submit to Professor"}
        </button>

        <button
          type="button"
          onClick={revealNextHint}
          disabled={hintLoading}
          className="inline-flex items-center gap-1.5 rounded-xl border border-pink-300 bg-white px-3.5 py-2 text-xs font-semibold text-berry-950 hover:bg-pink-50 transition-colors whitespace-nowrap shrink-0"
        >
          <HelpCircle className="h-3.5 w-3.5 text-barbie-600" />
          {hintStep < exercise.hints.length
            ? `Hint ${hintStep + 1} / ${exercise.hints.length}`
            : hintLoading
              ? "Getting clue..."
              : "Ask Extra Hint"}
        </button>

        <button
          type="button"
          onClick={() => setShowSolution((s) => !s)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-pink-200 bg-pink-50 px-3.5 py-2 text-xs font-semibold text-rose-ink hover:text-berry-950 transition-colors ml-auto whitespace-nowrap shrink-0"
        >
          <Lock className="h-3.5 w-3.5" />
          {showSolution ? "Hide Solution" : "Reveal Solution"}
        </button>
      </div>

      {hintStep > 0 && (
        <div className="rounded-xl bg-white border border-pink-200 p-3.5 space-y-1.5">
          {exercise.hints.slice(0, hintStep).map((h, i) => (
            <p key={i} className="text-xs text-berry-950">
              <span className="font-semibold text-barbie-600">Hint {i + 1}:</span> {h}
            </p>
          ))}
          {aiHint && (
            <p className="text-xs text-berry-950 pt-1 border-t border-pink-100">
              <span className="font-semibold text-barbie-600">Professor clue:</span>{" "}
              {aiHint}
            </p>
          )}
        </div>
      )}

      {showSolution && (
        <div className="space-y-1.5">
          <p className="text-[11px] font-medium text-rose-ink">
            Reference solution — compare with your own reasoning after trying first!
          </p>
          <pre className="pink-code-surface rounded-2xl p-4 font-mono-num text-xs leading-6 overflow-x-auto">
            {exercise.solution}
          </pre>
        </div>
      )}

      {evalError && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-900">
          {evalError}
        </div>
      )}

      {evaluation && (
        <div
          className={`rounded-2xl border p-4 space-y-3 ${
            evaluation.passed
              ? "bg-emerald-50/70 border-emerald-200"
              : "bg-amber-50/70 border-amber-200"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <h5 className="font-semibold text-sm text-berry-950">
              {evaluation.verdictTitle}
            </h5>
            <span className="font-mono-num text-xs font-bold text-berry-950">
              Score: {evaluation.score}/100
            </span>
          </div>
          <p className="text-xs text-berry-950 leading-relaxed">
            {evaluation.encouragement}
          </p>

          {evaluation.mistakes.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-pink-200/70">
              <p className="text-xs font-semibold text-berry-950">
                What to refine (and why):
              </p>
              {evaluation.mistakes.map((m, idx) => (
                <div key={idx} className="rounded-xl bg-white/90 p-3 text-xs space-y-1">
                  <p className="font-semibold text-rose-800">{m.issue}</p>
                  <p className="text-rose-ink">Why: {m.why}</p>
                  <p className="text-emerald-800">Fix: {m.fix}</p>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
            <div className="rounded-xl bg-white/80 p-2.5">
              <span className="text-rose-ink">Your complexity: </span>
              <span className="font-mono-num font-semibold text-berry-950">
                {evaluation.userComplexity}
              </span>
            </div>
            <div className="rounded-xl bg-white/80 p-2.5">
              <span className="text-rose-ink">Optimal: </span>
              <span className="font-mono-num font-semibold text-emerald-800">
                {evaluation.optimalComplexity}
              </span>
            </div>
          </div>

          <p className="text-xs text-rose-ink">{evaluation.comparison}</p>

          <pre className="pink-code-surface rounded-xl p-3 font-mono-num text-[11px] leading-5 overflow-x-auto">
            {evaluation.improvedCode}
          </pre>
        </div>
      )}
    </div>
  );
}

export function LessonStudio({
  topic,
  progress,
  onBackToRoadmap,
  onSelectTopic,
  onToggleRevision,
  onSaveWeakConcept,
  onSaveExerciseAttempt,
  onCacheLesson,
  onCompleteLesson,
  onOpenVisualLab,
  onOpenChat,
}: {
  topic: CurriculumTopic;
  progress: AcademyProgress;
  onBackToRoadmap: () => void;
  onSelectTopic: (t: CurriculumTopic) => void;
  onToggleRevision: (topicId: string) => void;
  onSaveWeakConcept: (topicId: string, note: string) => void;
  onSaveExerciseAttempt: (exId: string, code: string, passed: boolean, score: number) => void;
  onCacheLesson: (topicId: string, lesson: LessonContent) => void;
  onCompleteLesson: (topic: CurriculumTopic, crownTitle: string) => void;
  onOpenVisualLab: (tab?: VisualizerId) => void;
  onOpenChat: () => void;
}) {
  const mod = getModuleById(topic.moduleId);
  const { prev, next } = getAdjacentTopics(topic.id);

  const builtIn = FEATURED_LESSONS[topic.id];
  const cached = progress.cachedLessons[topic.id];
  const lesson = builtIn ?? cached ?? null;

  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [selectedLine, setSelectedLine] = useState<number>(0);
  const [weakNote, setWeakNote] = useState(progress.weakConcepts[topic.id] ?? "");

  useEffect(() => {
    setSelectedLine(0);
    setGenError(null);
    setWeakNote(progress.weakConcepts[topic.id] ?? "");
  }, [topic.id, progress.weakConcepts]);

  const isCompleted = progress.completedTopicIds.includes(topic.id);
  const isRevision = progress.revisionTopicIds.includes(topic.id);

  const generateLesson = async () => {
    setGenerating(true);
    setGenError(null);
    try {
      const res = await fetch("/api/professor/lesson", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topicTitle: topic.title,
          moduleTitle: mod?.title ?? "Curriculum",
          track: topic.track,
          prerequisites: topic.prerequisites,
          dsaPattern: topic.track === "dsa",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not generate lesson.");
      const content: LessonContent = {
        ...data.lesson,
        source: "ai-generated",
      };
      onCacheLesson(topic.id, content);
    } catch (err) {
      setGenError(
        err instanceof Error ? err.message : "Failed to generate AI lesson."
      );
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-6 pb-20">
      {/* Top breadcrumb & quick controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToRoadmap}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-rose-ink hover:text-barbie-600 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Roadmap
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {topic.visualizerId && (
            <button
              type="button"
              onClick={() => onOpenVisualLab(topic.visualizerId)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-pink-300 bg-white px-3.5 py-2 text-xs font-semibold text-berry-950 hover:bg-pink-50 whitespace-nowrap shrink-0"
            >
              <Eye className="h-3.5 w-3.5 text-barbie-600" />
              Open Interactive Visualizer
            </button>
          )}
          <button
            type="button"
            onClick={() => onToggleRevision(topic.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              isRevision
                ? "border-rose-400 bg-rose-100 text-rose-900"
                : "border-pink-200 bg-white text-berry-950 hover:bg-pink-50"
            }`}
          >
            <BookmarkCheck className="h-3.5 w-3.5" />
            {isRevision ? "Flagged for Revision" : "Mark for Revision"}
          </button>
          <button
            type="button"
            onClick={onOpenChat}
            className="inline-flex items-center gap-1.5 rounded-xl border border-pink-200 bg-white px-3.5 py-2 text-xs font-semibold text-berry-950 hover:bg-pink-50 whitespace-nowrap shrink-0"
          >
            <MessageCircleHeart className="h-3.5 w-3.5 text-barbie-600" />
            Ask Professor
          </button>
        </div>
      </div>

      {/* Lesson Header Card */}
      <div className="pink-surface rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-rose-ink">
            <span className="font-semibold text-barbie-600">
              {mod?.track === "python"
                ? `Python Module ${mod.number}`
                : `DSA Chapter ${mod?.number}`}{" "}
              · Topic {topic.order}
            </span>
            <span aria-hidden="true">·</span>
            <span className="capitalize">{topic.difficulty}</span>
            <span aria-hidden="true">·</span>
            <span>{topic.estimatedMinutes} min</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-berry-950">
            {topic.title}
          </h1>
          <p className="text-sm text-rose-ink leading-relaxed">{topic.subtitle}</p>
          <p className="text-xs text-rose-ink/80">
            Prerequisites:{" "}
            <span className="font-medium text-berry-950">
              {topic.prerequisites.length > 0
                ? topic.prerequisites.join(", ")
                : "None — starting from absolute zero"}
            </span>
          </p>
        </div>

        <div className="shrink-0 flex flex-col items-start md:items-end gap-2">
          <div className="text-xs text-rose-ink flex items-center gap-1.5">
            <Crown className="h-4 w-4 text-amber-500" />
            <span>Reward: {lesson?.crownTitle || topic.crownTitle}</span>
          </div>
          <button
            type="button"
            onClick={() => onCompleteLesson(topic, lesson?.crownTitle || topic.crownTitle)}
            className={`inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              isCompleted
                ? "bg-amber-100 text-amber-900 border border-amber-300"
                : "bg-barbie-600 text-white hover:bg-barbie-700 shadow-md"
            }`}
          >
            <Crown className="h-4 w-4" />
            {isCompleted ? "Crown Claimed · Replay" : "Complete & Claim Crown"}
          </button>
        </div>
      </div>

      {/* On-demand AI generator state when topic doesn't have built-in content yet */}
      {!lesson ? (
        <div className="pink-surface rounded-3xl p-8 sm:p-12 text-center space-y-4">
          <div className="mx-auto flex justify-center">
            <CuteBow className="w-10 h-6" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-berry-950">
            Ready to learn {topic.title}?
          </h2>
          <p className="text-sm text-rose-ink max-w-xl mx-auto leading-relaxed">
            Professor Satoru will craft the complete 16-part explanation (analogy, line-by-line walkthrough, memory diagram, dry-run table, complexity, common mistakes) plus 10 tiered exercises tailored specifically to this topic.
          </p>
          {genError && (
            <div className="mx-auto max-w-lg rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-900">
              {genError}
            </div>
          )}
          <div className="pt-2">
            <button
              type="button"
              onClick={generateLesson}
              disabled={generating}
              className="inline-flex items-center gap-2 rounded-2xl bg-barbie-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-barbie-700 disabled:opacity-50 transition-colors"
            >
              {generating ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
              {generating
                ? "Professor Satoru is writing your lesson..."
                : "Generate Full 16-Part Lesson & 10 Exercises"}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* 1-4: Foundations */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="pink-surface rounded-3xl p-6 space-y-4">
              <div>
                <h2 className="font-display text-xl font-bold text-berry-950">
                  1. Concept Introduction
                </h2>
                <p className="mt-2 text-sm text-rose-ink leading-relaxed">
                  {lesson.conceptIntro}
                </p>
              </div>
              <div className="border-t border-pink-100 pt-4">
                <h3 className="font-display text-lg font-bold text-berry-950">
                  2. Why It Exists
                </h3>
                <p className="mt-1.5 text-sm text-rose-ink leading-relaxed">
                  {lesson.whyItExists}
                </p>
              </div>
            </div>

            <div className="pink-surface rounded-3xl p-6 space-y-4">
              <div>
                <h2 className="font-display text-xl font-bold text-berry-950">
                  3. Real-World Analogy
                </h2>
                <p className="mt-2 text-sm text-rose-ink leading-relaxed">
                  {lesson.realWorldAnalogy}
                </p>
              </div>
              <div className="border-t border-pink-100 pt-4">
                <h3 className="font-display text-lg font-bold text-berry-950">
                  4. Technical Explanation
                </h3>
                <p className="mt-1.5 text-sm text-rose-ink leading-relaxed">
                  {lesson.technicalExplanation}
                </p>
              </div>
            </div>
          </div>

          {/* 5-7: Syntax, Code & Interactive Line-by-Line Inspector */}
          <div className="pink-surface rounded-3xl p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-bold text-berry-950">
                5–7. Syntax, Code &amp; Line-by-Line Inspector
              </h2>
              <span className="text-xs text-rose-ink">
                Click any line to inspect why it works
              </span>
            </div>

            <pre className="rounded-2xl bg-pink-50 border border-pink-200 p-4 font-mono-num text-xs text-berry-950 overflow-x-auto">
              {lesson.syntaxSummary}
            </pre>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
              <div className="pink-code-surface rounded-2xl p-4 overflow-x-auto space-y-1">
                {lesson.lineByLine.map((entry, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedLine(idx)}
                    className={`flex w-full items-start gap-3 rounded-xl px-3 py-2 text-left font-mono-num text-xs transition-colors ${
                      selectedLine === idx
                        ? "bg-barbie-600/35 text-white ring-1 ring-pink-400"
                        : "hover:bg-white/10 text-pink-100"
                    }`}
                  >
                    <span className="w-5 shrink-0 text-pink-300 text-right">
                      {entry.line}
                    </span>
                    <span className="whitespace-pre">{entry.code}</span>
                  </button>
                ))}
              </div>

              <div className="rounded-2xl bg-[#fff8fc] border border-pink-200 p-5 flex flex-col justify-center space-y-3">
                <p className="text-xs font-semibold text-barbie-600">
                  Line {lesson.lineByLine[selectedLine]?.line} Explanation
                </p>
                <code className="block rounded-xl bg-white border border-pink-200 px-3 py-2 font-mono-num text-xs text-berry-950">
                  {lesson.lineByLine[selectedLine]?.code}
                </code>
                <p className="text-sm text-rose-ink leading-relaxed">
                  {lesson.lineByLine[selectedLine]?.explanation}
                </p>
              </div>
            </div>
          </div>

          {/* 8-10: Keywords, Internal Execution & Memory Visualization */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="pink-surface rounded-3xl p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-berry-950">
                8. Keywords &amp; Symbols
              </h2>
              <div className="divide-y divide-pink-100">
                {lesson.keywordsAndSymbols.map((kw, i) => (
                  <div key={i} className="py-2.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                    <code className="font-mono-num text-xs font-bold text-barbie-600 shrink-0 min-w-[110px]">
                      {kw.term}
                    </code>
                    <p className="text-xs text-rose-ink leading-relaxed">{kw.meaning}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pink-surface rounded-3xl p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-berry-950">
                9–10. Internal Execution &amp; Memory
              </h2>
              <p className="text-sm text-rose-ink leading-relaxed">
                {lesson.internalExecution}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {lesson.memoryDiagram.map((box, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-pink-200 bg-[#fff8fc] p-3.5"
                  >
                    <div className="text-[11px] font-mono-num font-bold text-barbie-600">
                      {box.label}
                    </div>
                    <div className="mt-1 font-mono-num text-sm font-bold text-berry-950">
                      {box.value}
                    </div>
                    <div className="mt-0.5 text-[11px] text-rose-ink">{box.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 11-12: Dry Run Table & Expected Output */}
          <div className="pink-surface rounded-3xl p-6 sm:p-7 space-y-4">
            <h2 className="font-display text-2xl font-bold text-berry-950">
              11–12. Dry Run &amp; Expected Output
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-pink-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-pink-50 text-berry-950 border-b border-pink-100">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Step</th>
                    <th className="px-4 py-2.5 font-semibold">Memory / State</th>
                    <th className="px-4 py-2.5 font-semibold">Output / Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-pink-100 bg-white font-mono-num">
                  {lesson.dryRun.map((row, i) => (
                    <tr key={i}>
                      <td className="px-4 py-2.5 font-semibold text-barbie-600">
                        {row.step}
                      </td>
                      <td className="px-4 py-2.5 text-berry-950">{row.state}</td>
                      <td className="px-4 py-2.5 text-rose-ink">{row.output}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div>
              <p className="text-xs font-semibold text-berry-950 mb-1.5">
                Expected Output
              </p>
              <pre className="pink-code-surface rounded-2xl p-4 font-mono-num text-xs overflow-x-auto">
                {lesson.expectedOutput}
              </pre>
            </div>
          </div>

          {/* 13-16: Mistakes, Complexity, Applications, Advanced Example */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="pink-surface rounded-3xl p-6 space-y-3">
              <h2 className="font-display text-xl font-bold text-berry-950">
                13. Common Mistakes
              </h2>
              {lesson.commonMistakes.map((m, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-pink-100 bg-[#fff8fc] p-4 space-y-1 text-xs"
                >
                  <p className="font-semibold text-rose-900">{m.mistake}</p>
                  <p className="text-rose-ink">Why: {m.why}</p>
                  <p className="text-emerald-800 font-medium">Fix: {m.fix}</p>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <div className="pink-surface rounded-3xl p-6 space-y-2.5">
                <h2 className="font-display text-xl font-bold text-berry-950">
                  14. Complexity Analysis
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-pink-50 border border-pink-200 p-3.5">
                    <div className="text-[11px] text-rose-ink">Time</div>
                    <div className="font-mono-num text-sm font-bold text-berry-950 mt-0.5">
                      {lesson.complexity.time}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-pink-50 border border-pink-200 p-3.5">
                    <div className="text-[11px] text-rose-ink">Space</div>
                    <div className="font-mono-num text-sm font-bold text-berry-950 mt-0.5">
                      {lesson.complexity.space}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-rose-ink">{lesson.complexity.note}</p>
              </div>

              <div className="pink-surface rounded-3xl p-6 space-y-2">
                <h2 className="font-display text-xl font-bold text-berry-950">
                  15. Real-World Applications
                </h2>
                <ul className="space-y-1.5 text-xs text-rose-ink list-disc pl-4">
                  {lesson.realWorldApplications.map((app, i) => (
                    <li key={i}>{app}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="pink-surface rounded-3xl p-6 space-y-3">
            <h2 className="font-display text-xl font-bold text-berry-950">
              16. Level-Up Example: {lesson.advancedExample.title}
            </h2>
            <pre className="pink-code-surface rounded-2xl p-4 font-mono-num text-xs leading-6 overflow-x-auto">
              {lesson.advancedExample.code}
            </pre>
            <p className="text-sm text-rose-ink">{lesson.advancedExample.explanation}</p>
          </div>

          {/* Weak concept personal note */}
          <div className="pink-surface-soft rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="shrink-0">
              <p className="text-xs font-semibold text-berry-950">Personal Revision Note</p>
              <p className="text-[11px] text-rose-ink">Flag anything confusing to revisit later.</p>
            </div>
            <input
              value={weakNote}
              onChange={(e) => setWeakNote(e.target.value)}
              onBlur={() => onSaveWeakConcept(topic.id, weakNote)}
              placeholder="e.g. Re-practice aliasing vs copying before interview..."
              className="flex-1 rounded-xl border border-pink-200 bg-white px-3.5 py-2 text-xs text-berry-950"
            />
          </div>

          {/* Full 10-Exercise Trainer */}
          <div className="pink-surface rounded-3xl p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-barbie-600">
                  Exercise System · Solutions Hidden Until Requested
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-berry-950 mt-1">
                  10 Practice Exercises
                </h2>
              </div>
              <p className="text-xs text-rose-ink">
                3 Beginner · 3 Intermediate · 2 Advanced · 1 Real-World · 1 Logic
              </p>
            </div>

            <div className="space-y-4">
              {lesson.exercises.map((exercise) => {
                const attempt = progress.exerciseAttempts[exercise.id];
                return (
                  <ExerciseCard
                    key={exercise.id}
                    exercise={exercise}
                    topicTitle={topic.title}
                    savedCode={attempt?.code}
                    savedPassed={attempt?.passed}
                    onSaveAttempt={onSaveExerciseAttempt}
                  />
                );
              })}
            </div>
          </div>

          {/* Complete & Next Footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            {prev ? (
              <button
                type="button"
                onClick={() => onSelectTopic(prev)}
                className="inline-flex items-center gap-2 rounded-2xl border border-pink-200 bg-white px-5 py-3 text-sm font-semibold text-berry-950 hover:bg-pink-50"
              >
                <ArrowLeft className="h-4 w-4" />
                {prev.title}
              </button>
            ) : (
              <div />
            )}

            <button
              type="button"
              onClick={() =>
                onCompleteLesson(topic, lesson.crownTitle || topic.crownTitle)
              }
              className="inline-flex items-center gap-2 rounded-2xl bg-barbie-600 px-6 py-3 text-sm font-semibold text-white hover:bg-barbie-700 shadow-md"
            >
              <Crown className="h-4 w-4 text-amber-200" />
              {isCompleted ? "Re-open Crown Ceremony" : "Complete Lesson & Earn Crown"}
            </button>

            {next ? (
              <button
                type="button"
                onClick={() => onSelectTopic(next)}
                className="inline-flex items-center gap-2 rounded-2xl border border-pink-200 bg-white px-5 py-3 text-sm font-semibold text-berry-950 hover:bg-pink-50"
              >
                {next.title}
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <div />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
