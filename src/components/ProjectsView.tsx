import { useState } from "react";
import { CheckCircle2, Crown, Award } from "lucide-react";
import { MODULE_ASSESSMENTS, PROJECTS } from "../data/projectsAndAssessments";
import { ASSETS, type AcademyProgress, type ModuleAssessment, type ProjectItem } from "../types/academy";
import { SafeImage } from "./PinkMotifs";

function AssessmentCard({
  assessment,
  passed,
  onPass,
}: {
  assessment: ModuleAssessment;
  passed: boolean;
  onPass: (assessment: ModuleAssessment) => void;
}) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = assessment.questions.reduce(
    (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );
  const pct = Math.round((score / assessment.questions.length) * 100);

  const submit = () => {
    setSubmitted(true);
    if (pct >= 70) {
      onPass(assessment);
    }
  };

  return (
    <div className="pink-surface rounded-3xl p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-pink-100 pb-4">
        <div>
          <p className="text-xs text-barbie-600 font-semibold flex items-center gap-1.5">
            <Crown className="h-3.5 w-3.5 text-amber-500" />
            {assessment.tiaraTitle}
          </p>
          <h3 className="font-display text-xl font-bold text-berry-950 mt-0.5">
            {assessment.title}
          </h3>
        </div>
        {passed && (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="h-4 w-4" />
            Tiara Earned
          </span>
        )}
      </div>

      <div className="space-y-5">
        {assessment.questions.map((q, qi) => (
          <div key={q.id} className="space-y-2">
            <p className="text-sm font-semibold text-berry-950">
              {qi + 1}. {q.question}
            </p>
            {q.codeSnippet && (
              <pre className="pink-code-surface rounded-xl p-3 font-mono-num text-xs overflow-x-auto">
                {q.codeSnippet}
              </pre>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {q.options.map((opt, oi) => {
                const picked = answers[q.id] === oi;
                const isCorrect = q.correctIndex === oi;
                let style = "border-pink-200 bg-[#fff9fc] text-berry-950 hover:bg-pink-50";
                if (submitted) {
                  if (isCorrect) style = "border-emerald-400 bg-emerald-50 text-emerald-950";
                  else if (picked) style = "border-rose-400 bg-rose-50 text-rose-950";
                } else if (picked) {
                  style = "border-barbie-600 bg-pink-100 text-berry-950";
                }
                return (
                  <button
                    key={oi}
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setAnswers((prev) => ({ ...prev, [q.id]: oi }));
                    }}
                    className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <p className="text-xs text-rose-ink pl-1">
                {q.explanation}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={submit}
          className="rounded-xl bg-barbie-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-barbie-700 transition-colors"
        >
          Grade Assessment
        </button>
        {submitted && (
          <p className="text-sm font-semibold text-berry-950 font-mono-num">
            Score: {score}/{assessment.questions.length} ({pct}%) —{" "}
            {pct >= 70 ? "Passed! Tiara awarded." : "Review explanations & try again."}
          </p>
        )}
      </div>
    </div>
  );
}

export function ProjectsView({
  progress,
  onCompleteProject,
  onPassAssessment,
}: {
  progress: AcademyProgress;
  onCompleteProject: (proj: ProjectItem) => void;
  onPassAssessment: (assessment: ModuleAssessment) => void;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-10 pb-20">
      {/* Aesthetic Barbie Dreamhouse desk header */}
      <div className="relative overflow-hidden rounded-3xl border border-pink-200">
        <SafeImage
          src={ASSETS.barbieDeskBg}
          alt="Pastel pink Barbie Dreamhouse coding workspace desk"
          className="h-52 w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#3d0620]/85 via-[#3d0620]/55 to-transparent p-6 sm:p-10 flex flex-col justify-center">
          <p className="text-xs font-semibold text-pink-200">
            Project-Based Learning &amp; Mastery Checks
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-1 max-w-xl">
            Build real Python apps &amp; unlock Royal Module Tiaras
          </h1>
        </div>
      </div>

      {/* Projects */}
      <section className="space-y-5">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-berry-950">
            Guided Portfolio Projects
          </h2>
          <p className="text-sm text-rose-ink mt-1">
            Each project lists clear requirements, clean architecture, testing goals, and stretch improvements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PROJECTS.map((proj) => {
            const done = progress.completedProjectIds.includes(proj.id);
            return (
              <div
                key={proj.id}
                className="pink-surface rounded-3xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-rose-ink">
                    <span className="font-semibold text-barbie-600 capitalize">
                      {proj.level} Project
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Crown className="h-3.5 w-3.5 text-amber-500" />
                      {proj.crownTitle}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-berry-950">
                    {proj.title}
                  </h3>
                  <p className="text-sm text-rose-ink leading-relaxed">
                    {proj.summary}
                  </p>
                  <p className="text-xs text-berry-950">
                    <span className="font-semibold">Concepts: </span>
                    {proj.concepts.join(" · ")}
                  </p>

                  <div className="pt-2 space-y-2 text-xs text-rose-ink">
                    <div>
                      <p className="font-semibold text-berry-950 mb-1">Requirements</p>
                      <ul className="list-disc pl-4 space-y-0.5">
                        {proj.requirements.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold text-berry-950 mb-0.5">Architecture</p>
                      <p>{proj.architecture}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-berry-950 mb-0.5">Testing Focus</p>
                      <p>{proj.testingTips.join(" ")}</p>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onCompleteProject(proj)}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                    done
                      ? "bg-amber-100 text-amber-900 border border-amber-300"
                      : "bg-barbie-600 text-white hover:bg-barbie-700"
                  }`}
                >
                  <Award className="h-4 w-4" />
                  {done ? "Project Crown Earned" : "Mark Project Built & Claim Crown"}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Module Assessments */}
      <section className="space-y-5">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-berry-950">
            Module Assessments
          </h2>
          <p className="text-sm text-rose-ink mt-1">
            Score 70% or higher to prove mastery and unlock the module's tiara.
          </p>
        </div>

        <div className="space-y-5">
          {MODULE_ASSESSMENTS.map((a) => (
            <AssessmentCard
              key={a.id}
              assessment={a}
              passed={progress.passedAssessmentIds.includes(a.id)}
              onPass={onPassAssessment}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
