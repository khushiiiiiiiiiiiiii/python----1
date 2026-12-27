import { Crown, X, Check } from "lucide-react";
import { ASSETS, type VirtualCrown } from "../types/academy";
import { CuteBow, SafeImage } from "./PinkMotifs";

export function CrownCeremonyModal({
  crown,
  onClose,
  onNextLesson,
  hasNext,
}: {
  crown: VirtualCrown | null;
  onClose: () => void;
  onNextLesson?: () => void;
  hasNext?: boolean;
}) {
  if (!crown) return null;

  const sparkles = [
    { tx: "-85px", ty: "-95px", rot: "-45deg", delay: "0s" },
    { tx: "90px", ty: "-88px", rot: "55deg", delay: "0.08s" },
    { tx: "-55px", ty: "-120px", rot: "-20deg", delay: "0.14s" },
    { tx: "52px", ty: "-125px", rot: "30deg", delay: "0.1s" },
    { tx: "-105px", ty: "-45px", rot: "-80deg", delay: "0.18s" },
    { tx: "105px", ty: "-50px", rot: "75deg", delay: "0.12s" },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3d0620]/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Virtual crown awarded"
    >
      <div className="animate-crown-pop relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-6 text-center shadow-2xl border border-pink-200">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-rose-ink hover:bg-pink-50 transition-colors"
          aria-label="Close crown popup"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="pointer-events-none absolute inset-x-0 top-24 flex justify-center">
          {sparkles.map((s, idx) => (
            <span
              key={idx}
              className="animate-confetti absolute h-3 w-3 rounded-sm"
              style={
                {
                  backgroundColor: idx % 2 === 0 ? "#F59E0B" : "#EC2A87",
                  "--tx": s.tx,
                  "--ty": s.ty,
                  "--rot": s.rot,
                  animationDelay: s.delay,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <div className="mx-auto mb-3 flex justify-center">
          <CuteBow className="w-10 h-6" />
        </div>

        <div className="relative mx-auto mb-4 h-44 w-64 overflow-hidden rounded-2xl border border-pink-200 shadow-md">
          <SafeImage
            src={ASSETS.crownHero}
            alt="Rose-gold princess tiara crown"
            className="h-full w-full object-cover"
            fallbackLabel="Royal Tiara"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3d0620]/50 via-transparent to-transparent" />
          <div className="absolute bottom-2 inset-x-0 flex items-center justify-center gap-1.5 text-white text-xs font-medium">
            <Crown className="h-4 w-4 text-amber-300" />
            <span>Added to your Crown Vault</span>
          </div>
        </div>

        <p className="text-xs font-medium text-barbie-600">
          {crown.kind === "module"
            ? "Module Assessment Passed"
            : crown.kind === "project"
              ? "Project Milestone Completed"
              : "Lesson Mastery Awarded"}
        </p>

        <h2 className="font-display mt-1 text-2xl font-bold text-berry-950">
          {crown.crownTitle}
        </h2>
        <p className="mt-2 text-sm text-rose-ink leading-relaxed">
          You unlocked this virtual crown for mastering{" "}
          <span className="font-semibold text-berry-950">{crown.topicTitle}</span>.
          Keep shining — your Python + DSA royal collection is growing.
        </p>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-pink-200 bg-pink-50 px-5 py-2.5 text-sm font-semibold text-berry-950 hover:bg-pink-100 transition-colors whitespace-nowrap shrink-0"
          >
            Admire Crown
          </button>
          {hasNext && onNextLesson && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onNextLesson();
              }}
              className="rounded-xl bg-barbie-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-barbie-700 transition-colors whitespace-nowrap shrink-0"
            >
              Next Lesson
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function CrownCollectionDrawer({
  open,
  onClose,
  crowns,
  totalTopics,
}: {
  open: boolean;
  onClose: () => void;
  crowns: VirtualCrown[];
  totalTopics: number;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#3d0620]/40 backdrop-blur-[2px]">
      <div className="flex h-full w-full max-w-md flex-col bg-[#fff7fb] shadow-2xl border-l border-pink-200">
        <div className="flex items-center justify-between border-b border-pink-200 bg-white px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Crown className="h-5 w-5 text-amber-500" />
            <h2 className="font-display text-xl font-bold text-berry-950">
              Royal Crown Vault
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-rose-ink hover:bg-pink-50 transition-colors"
            aria-label="Close crown vault"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          <div className="relative overflow-hidden rounded-2xl border border-pink-200">
            <SafeImage
              src={ASSETS.crownHero}
              alt="Princess crown collection display"
              className="h-36 w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3d0620]/80 via-[#3d0620]/25 to-transparent p-4 flex flex-col justify-end text-white">
              <div className="text-3xl font-display font-bold tabular-nums">
                {crowns.length}
                <span className="text-base font-normal text-pink-100">
                  {" "}
                  / {totalTopics}+ crowns
                </span>
              </div>
              <p className="text-xs text-pink-100">
                Complete any lesson, assessment, or project to earn a new tiara.
              </p>
            </div>
          </div>

          {crowns.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-pink-300 bg-white/80 p-8 text-center">
              <Crown className="mx-auto h-8 w-8 text-pink-300 mb-2" />
              <p className="font-display text-lg font-semibold text-berry-950">
                Your velvet tray awaits
              </p>
              <p className="mt-1 text-sm text-rose-ink">
                Finish Module 1, Topic 1 ("What is Programming?") to claim your very first First Spark Tiara.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {crowns.map((c) => (
                <div
                  key={c.id}
                  className="flex items-start gap-3.5 rounded-2xl bg-white p-4 border border-pink-200 shadow-sm"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 border border-amber-200">
                    <Crown className="h-5 w-5 text-amber-500" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-semibold text-berry-950 truncate">
                        {c.crownTitle}
                      </h3>
                      <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                    </div>
                    <p className="text-xs text-rose-ink mt-0.5 truncate">
                      {c.topicTitle} · {c.moduleTitle}
                    </p>
                    <p className="text-[11px] text-rose-ink/75 mt-1 tabular-nums">
                      Earned {new Date(c.earnedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
