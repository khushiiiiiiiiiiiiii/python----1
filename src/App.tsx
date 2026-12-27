/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { Crown, MessageCircleHeart } from "lucide-react";
import {
  ALL_TOPICS,
  DEFAULT_TOPIC_ID,
  getAdjacentTopics,
  getModuleById,
  getTopicById,
} from "./data/curriculum";
import { CrownCeremonyModal, CrownCollectionDrawer } from "./components/CrownCeremony";
import { LessonStudio } from "./components/LessonStudio";
import { SakuraPetalsLayer } from "./components/PinkMotifs";
import { ProfessorChatDrawer } from "./components/ProfessorChatDrawer";
import { ProgressView } from "./components/ProgressView";
import { ProjectsView } from "./components/ProjectsView";
import { RoadmapView } from "./components/RoadmapView";
import { VisualLab } from "./components/VisualLab";
import type {
  AcademyProgress,
  AppView,
  CurriculumTopic,
  LessonContent,
  ModuleAssessment,
  ProjectItem,
  VirtualCrown,
  VisualizerId,
} from "./types/academy";
import { createDefaultProgress, loadProgress, saveProgress } from "./utils/storage";

const NAV_ITEMS: Array<{ id: AppView; label: string }> = [
  { id: "roadmap", label: "Roadmap" },
  { id: "learn", label: "Learn" },
  { id: "visual-lab", label: "Visual Lab" },
  { id: "projects", label: "Projects" },
  { id: "progress", label: "Progress" },
];

export default function App() {
  const [progress, setProgress] = useState<AcademyProgress>(() => loadProgress());
  const [view, setView] = useState<AppView>("roadmap");
  const [activeTopicId, setActiveTopicId] = useState<string>(
    () => loadProgress().lastTopicId || DEFAULT_TOPIC_ID
  );
  const [visualTab, setVisualTab] = useState<VisualizerId>("binary-search");
  const [crownVaultOpen, setCrownVaultOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [celebratingCrown, setCelebratingCrown] = useState<VirtualCrown | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const activeTopic = getTopicById(activeTopicId) ?? ALL_TOPICS[0];
  const { next: nextTopic } = getAdjacentTopics(activeTopic.id);

  const openTopic = (topic: CurriculumTopic) => {
    setActiveTopicId(topic.id);
    setProgress((prev) => ({ ...prev, lastTopicId: topic.id }));
    setView("learn");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openVisualLab = (tab?: VisualizerId) => {
    if (tab) setVisualTab(tab);
    setView("visual-lab");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const awardCrown = (crown: VirtualCrown) => {
    setProgress((prev) => {
      const exists = prev.crowns.some(
        (c) => c.topicId === crown.topicId && c.kind === crown.kind
      );
      return {
        ...prev,
        crowns: exists ? prev.crowns : [crown, ...prev.crowns],
      };
    });
    setCelebratingCrown(crown);
  };

  const handleCompleteLesson = (topic: CurriculumTopic, crownTitle: string) => {
    const mod = getModuleById(topic.moduleId);
    setProgress((prev) => ({
      ...prev,
      completedTopicIds: prev.completedTopicIds.includes(topic.id)
        ? prev.completedTopicIds
        : [...prev.completedTopicIds, topic.id],
      revisionTopicIds: prev.revisionTopicIds.filter((id) => id !== topic.id),
    }));

    awardCrown({
      id: `crown-${topic.id}`,
      topicId: topic.id,
      crownTitle,
      topicTitle: topic.title,
      moduleTitle: mod?.title ?? "PinkPy Academy",
      earnedAt: new Date().toISOString(),
      kind: "lesson",
    });
  };

  const handleCompleteProject = (proj: ProjectItem) => {
    setProgress((prev) => ({
      ...prev,
      completedProjectIds: prev.completedProjectIds.includes(proj.id)
        ? prev.completedProjectIds
        : [...prev.completedProjectIds, proj.id],
    }));

    awardCrown({
      id: `crown-proj-${proj.id}`,
      topicId: proj.id,
      crownTitle: proj.crownTitle,
      topicTitle: proj.title,
      moduleTitle: "Portfolio Project",
      earnedAt: new Date().toISOString(),
      kind: "project",
    });
  };

  const handlePassAssessment = (assessment: ModuleAssessment) => {
    setProgress((prev) => ({
      ...prev,
      passedAssessmentIds: prev.passedAssessmentIds.includes(assessment.id)
        ? prev.passedAssessmentIds
        : [...prev.passedAssessmentIds, assessment.id],
    }));

    awardCrown({
      id: `crown-assess-${assessment.id}`,
      topicId: assessment.id,
      crownTitle: assessment.tiaraTitle,
      topicTitle: assessment.title,
      moduleTitle: "Module Assessment",
      earnedAt: new Date().toISOString(),
      kind: "module",
    });
  };

  const handleToggleRevision = (topicId: string) => {
    setProgress((prev) => {
      const has = prev.revisionTopicIds.includes(topicId);
      return {
        ...prev,
        revisionTopicIds: has
          ? prev.revisionTopicIds.filter((id) => id !== topicId)
          : [...prev.revisionTopicIds, topicId],
      };
    });
  };

  const handleSaveWeakConcept = (topicId: string, note: string) => {
    setProgress((prev) => ({
      ...prev,
      weakConcepts: { ...prev.weakConcepts, [topicId]: note },
    }));
  };

  const handleSaveExerciseAttempt = (
    exId: string,
    code: string,
    passed: boolean,
    score: number
  ) => {
    setProgress((prev) => ({
      ...prev,
      exerciseAttempts: {
        ...prev.exerciseAttempts,
        [exId]: { code, passed, score, updatedAt: new Date().toISOString() },
      },
    }));
  };

  const handleCacheLesson = (topicId: string, lesson: LessonContent) => {
    setProgress((prev) => ({
      ...prev,
      cachedLessons: { ...prev.cachedLessons, [topicId]: lesson },
    }));
  };

  const handleResetProgress = () => {
    const fresh = createDefaultProgress();
    setProgress(fresh);
    setActiveTopicId(DEFAULT_TOPIC_ID);
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <SakuraPetalsLayer />

      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-pink-200/90 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 h-16">
          {/* Zone 1: Single text brand wordmark */}
          <button
            type="button"
            onClick={() => setView("roadmap")}
            className="font-display text-xl font-bold tracking-tight text-berry-950 hover:text-barbie-600 transition-colors whitespace-nowrap shrink-0"
          >
            PinkPy Academy
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setView(item.id)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  view === item.id
                    ? "border-barbie-600 text-barbie-600 font-semibold"
                    : "border-transparent text-rose-ink hover:text-berry-950"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <button
            type="button"
            onClick={() => setCrownVaultOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-barbie-600 px-4 py-2 text-xs font-semibold text-white hover:bg-barbie-700 transition-colors whitespace-nowrap shrink-0"
          >
            <Crown className="h-3.5 w-3.5 text-amber-200" />
            <span className="tabular-nums">Crowns ({progress.crowns.length})</span>
          </button>
        </div>

        {/* Compact mobile navigation row */}
        <nav className="md:hidden flex items-center gap-1 overflow-x-auto px-4 pb-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                view === item.id
                  ? "bg-pink-100 text-barbie-600"
                  : "text-rose-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1">
        {view === "roadmap" && (
          <RoadmapView
            progress={progress}
            onSelectTopic={openTopic}
            onOpenVisualLab={openVisualLab}
            onOpenCrownVault={() => setCrownVaultOpen(true)}
            onOpenChat={() => setChatOpen(true)}
          />
        )}

        {view === "learn" && (
          <LessonStudio
            topic={activeTopic}
            progress={progress}
            onBackToRoadmap={() => setView("roadmap")}
            onSelectTopic={openTopic}
            onToggleRevision={handleToggleRevision}
            onSaveWeakConcept={handleSaveWeakConcept}
            onSaveExerciseAttempt={handleSaveExerciseAttempt}
            onCacheLesson={handleCacheLesson}
            onCompleteLesson={handleCompleteLesson}
            onOpenVisualLab={openVisualLab}
            onOpenChat={() => setChatOpen(true)}
          />
        )}

        {view === "visual-lab" && <VisualLab initialTab={visualTab} />}

        {view === "projects" && (
          <ProjectsView
            progress={progress}
            onCompleteProject={handleCompleteProject}
            onPassAssessment={handlePassAssessment}
          />
        )}

        {view === "progress" && (
          <ProgressView
            progress={progress}
            onSelectTopic={openTopic}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      {/* Quiet minimal footer */}
      <footer className="relative z-10 border-t border-pink-200/80 bg-white/70">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 py-5 text-xs text-rose-ink">
          <span>PinkPy Academy — Interactive Python &amp; DSA Studio</span>
          <button
            type="button"
            onClick={() => setView("progress")}
            className="font-semibold text-barbie-600 hover:underline whitespace-nowrap shrink-0"
          >
            Open Master Prompt Vault
          </button>
        </div>
      </footer>

      {/* Floating Ask Professor shortcut */}
      <button
        type="button"
        onClick={() => setChatOpen(true)}
        className="animate-bob fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-2xl bg-barbie-600 px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-pink-500/25 hover:bg-barbie-700 transition-colors"
        aria-label="Ask Professor Satoru"
      >
        <MessageCircleHeart className="h-4 w-4" />
        <span className="hidden sm:inline">Ask Professor</span>
      </button>

      {/* Modals & Drawers */}
      <CrownCeremonyModal
        crown={celebratingCrown}
        onClose={() => setCelebratingCrown(null)}
        hasNext={celebratingCrown?.kind === "lesson" && Boolean(nextTopic)}
        onNextLesson={() => nextTopic && openTopic(nextTopic)}
      />

      <CrownCollectionDrawer
        open={crownVaultOpen}
        onClose={() => setCrownVaultOpen(false)}
        crowns={progress.crowns}
        totalTopics={ALL_TOPICS.length}
      />

      <ProfessorChatDrawer
        open={chatOpen}
        onClose={() => setChatOpen(false)}
        currentTopicTitle={activeTopic.title}
      />
    </div>
  );
}
