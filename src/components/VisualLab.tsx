import { useEffect, useMemo, useState } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Plus,
  Trash2,
} from "lucide-react";
import type { VisualizerId } from "../types/academy";
import { CutePointerArrow } from "./PinkMotifs";

const TABS: Array<{ id: VisualizerId; label: string }> = [
  { id: "binary-search", label: "Binary Search" },
  { id: "two-pointer", label: "Two Pointers" },
  { id: "recursion", label: "Call Stack" },
  { id: "stack-queue", label: "Stack & Queue" },
  { id: "sorting", label: "Sorting" },
  { id: "graph", label: "Graph BFS / DFS" },
  { id: "dp", label: "DP Table" },
  { id: "memory", label: "Python Memory" },
];

function PlaybackControls({
  step,
  total,
  playing,
  onTogglePlay,
  onPrev,
  onNext,
  onReset,
}: {
  step: number;
  total: number;
  playing: boolean;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onReset: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center gap-1.5 rounded-xl border border-pink-200 bg-white px-3 py-2 text-xs font-semibold text-berry-950 hover:bg-pink-50 transition-colors whitespace-nowrap shrink-0"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Reset
      </button>
      <button
        type="button"
        onClick={onPrev}
        disabled={step === 0}
        className="inline-flex items-center gap-1 rounded-xl border border-pink-200 bg-white px-3 py-2 text-xs font-semibold text-berry-950 hover:bg-pink-50 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
      >
        <SkipBack className="h-3.5 w-3.5" />
        Back
      </button>
      <button
        type="button"
        onClick={onTogglePlay}
        className="inline-flex items-center gap-1.5 rounded-xl bg-barbie-600 px-4 py-2 text-xs font-semibold text-white hover:bg-barbie-700 transition-colors whitespace-nowrap shrink-0"
      >
        {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        {playing ? "Pause" : "Play"}
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={step >= total - 1}
        className="inline-flex items-center gap-1 rounded-xl border border-pink-200 bg-white px-3 py-2 text-xs font-semibold text-berry-950 hover:bg-pink-50 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
      >
        Step
        <SkipForward className="h-3.5 w-3.5" />
      </button>
      <span className="ml-auto text-xs font-mono-num text-rose-ink">
        Step {step + 1} / {Math.max(1, total)}
      </span>
    </div>
  );
}

/* ---------- 1. Binary Search ---------- */
function BinarySearchViz() {
  const arr = [4, 9, 14, 19, 24, 31, 37, 45, 52];
  const [target, setTarget] = useState(37);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const frames = useMemo(() => {
    const list: Array<{
      l: number;
      r: number;
      m: number;
      eliminated: number[];
      message: string;
      status: "searching" | "found" | "missing";
    }> = [];
    let l = 0;
    let r = arr.length - 1;
    const eliminated = new Set<number>();

    while (l <= r) {
      const m = Math.floor((l + r) / 2);
      if (arr[m] === target) {
        list.push({
          l,
          r,
          m,
          eliminated: Array.from(eliminated),
          message: `arr[${m}] == ${target} -> Found exact target at index ${m}!`,
          status: "found",
        });
        return list;
      } else if (arr[m] < target) {
        list.push({
          l,
          r,
          m,
          eliminated: Array.from(eliminated),
          message: `arr[${m}] (${arr[m]}) < ${target} -> Eliminate left half [0..${m}], move left = ${m + 1}.`,
          status: "searching",
        });
        for (let i = l; i <= m; i++) eliminated.add(i);
        l = m + 1;
      } else {
        list.push({
          l,
          r,
          m,
          eliminated: Array.from(eliminated),
          message: `arr[${m}] (${arr[m]}) > ${target} -> Eliminate right half [${m}..${arr.length - 1}], move right = ${m - 1}.`,
          status: "searching",
        });
        for (let i = m; i <= r; i++) eliminated.add(i);
        r = m - 1;
      }
    }
    list.push({
      l,
      r,
      m: -1,
      eliminated: Array.from(eliminated),
      message: `Window empty (left > right). ${target} is not in the array -> return -1.`,
      status: "missing",
    });
    return list;
  }, [target]);

  useEffect(() => {
    setStep(0);
    setPlaying(false);
  }, [target]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStep((s) => {
        if (s >= frames.length - 1) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, 1100);
    return () => window.clearInterval(id);
  }, [playing, frames.length]);

  const current = frames[Math.min(step, frames.length - 1)];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-bold text-berry-950">
            Binary Search · O(log n)
          </h3>
          <p className="text-sm text-rose-ink">
            Watch left (L), mid (M), and right (R) arrows halve the sorted array every step.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold text-berry-950">Target:</span>
          {[9, 24, 37, 52, 28].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setTarget(val)}
              className={`rounded-lg px-2.5 py-1.5 font-mono-num font-semibold transition-colors ${
                target === val
                  ? "bg-barbie-600 text-white"
                  : "bg-pink-50 text-berry-950 border border-pink-200 hover:bg-pink-100"
              }`}
            >
              {val}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-[#fff8fc] border border-pink-200 p-6 overflow-x-auto">
        <div className="flex items-end justify-center gap-2.5 min-w-[540px] pt-10 pb-8">
          {arr.map((val, idx) => {
            const isElim = current.eliminated.includes(idx);
            const isMid = current.m === idx;
            const isLeft = current.l === idx;
            const isRight = current.r === idx;
            const isFound = isMid && current.status === "found";

            return (
              <div key={idx} className="relative flex flex-col items-center">
                {isMid && (
                  <div className="absolute -top-11 flex flex-col items-center text-barbie-600">
                    <span className="text-[11px] font-bold">M</span>
                    <CutePointerArrow className="w-4 h-5" />
                  </div>
                )}

                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 font-mono-num text-base font-bold transition-all duration-300 ${
                    isFound
                      ? "border-amber-500 bg-amber-100 text-amber-900 scale-110 shadow-md"
                      : isMid
                        ? "border-barbie-600 bg-barbie-600 text-white scale-105 shadow-md"
                        : isElim
                          ? "border-pink-100 bg-pink-50/50 text-pink-300"
                          : "border-pink-300 bg-white text-berry-950"
                  }`}
                >
                  {val}
                </div>
                <span className="mt-1.5 text-[11px] font-mono-num text-rose-ink">
                  [{idx}]
                </span>

                <div className="absolute -bottom-8 flex items-center gap-1 text-[11px] font-bold">
                  {isLeft && <span className="text-sky-700">L</span>}
                  {isRight && <span className="text-purple-700">R</span>}
                </div>
              </div>
            );
          })}
        </div>

        <div
          className={`mt-2 rounded-xl px-4 py-3 text-sm font-medium border ${
            current.status === "found"
              ? "bg-amber-50 border-amber-300 text-amber-950"
              : current.status === "missing"
                ? "bg-rose-50 border-rose-300 text-rose-900"
                : "bg-white border-pink-200 text-berry-950"
          }`}
        >
          {current.message}
        </div>
      </div>

      <PlaybackControls
        step={step}
        total={frames.length}
        playing={playing}
        onTogglePlay={() => setPlaying((p) => !p)}
        onPrev={() => setStep((s) => Math.max(0, s - 1))}
        onNext={() => setStep((s) => Math.min(frames.length - 1, s + 1))}
        onReset={() => {
          setPlaying(false);
          setStep(0);
        }}
      />

      <div className="overflow-x-auto rounded-2xl border border-pink-200 bg-white">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-pink-100 bg-pink-50/70 text-berry-950">
            <tr>
              <th className="px-4 py-2.5 font-semibold">Step</th>
              <th className="px-4 py-2.5 font-semibold">Left (L)</th>
              <th className="px-4 py-2.5 font-semibold">Mid (M)</th>
              <th className="px-4 py-2.5 font-semibold">Right (R)</th>
              <th className="px-4 py-2.5 font-semibold">Decision</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-pink-100 font-mono-num">
            {frames.slice(0, step + 1).map((f, i) => (
              <tr key={i} className={i === step ? "bg-pink-50/60" : ""}>
                <td className="px-4 py-2 text-berry-950">{i + 1}</td>
                <td className="px-4 py-2">{f.l}</td>
                <td className="px-4 py-2 font-bold text-barbie-600">{f.m >= 0 ? `${f.m} (${arr[f.m]})` : "—"}</td>
                <td className="px-4 py-2">{f.r}</td>
                <td className="px-4 py-2 font-sans text-rose-ink">{f.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------- 2. Two Pointers ---------- */
function TwoPointerViz() {
  const arr = [2, 4, 7, 11, 15, 19, 24];
  const [target, setTarget] = useState(18);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const frames = useMemo(() => {
    const out: Array<{ l: number; r: number; sum: number; note: string; done: boolean }> = [];
    let l = 0;
    let r = arr.length - 1;
    while (l < r) {
      const sum = arr[l] + arr[r];
      if (sum === target) {
        out.push({ l, r, sum, note: `${arr[l]} + ${arr[r]} == ${target} -> Pair found at [${l}, ${r}]!`, done: true });
        break;
      }
      if (sum < target) {
        out.push({ l, r, sum, note: `${arr[l]} + ${arr[r]} = ${sum} < ${target} -> Too small! Move L right.`, done: false });
        l++;
      } else {
        out.push({ l, r, sum, note: `${arr[l]} + ${arr[r]} = ${sum} > ${target} -> Too big! Move R left.`, done: false });
        r--;
      }
    }
    if (!out.some((f) => f.done)) {
      out.push({ l, r, sum: arr[l] + arr[r], note: `Pointers met. No pair sums to ${target}.`, done: false });
    }
    return out;
  }, [target]);

  useEffect(() => {
    setStep(0);
    setPlaying(false);
  }, [target]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStep((s) => {
        if (s >= frames.length - 1) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [playing, frames.length]);

  const f = frames[Math.min(step, frames.length - 1)];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-bold text-berry-950">
            Two-Pointer Pair Sum · O(n)
          </h3>
          <p className="text-sm text-rose-ink">Opposite-end arrows converge cleanly without nested loops.</p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold">Target Sum:</span>
          {[11, 18, 26, 35, 50].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setTarget(v)}
              className={`rounded-lg px-2.5 py-1.5 font-mono-num font-semibold ${
                target === v ? "bg-barbie-600 text-white" : "bg-pink-50 border border-pink-200 text-berry-950"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-[#fff8fc] border border-pink-200 p-6">
        <div className="flex items-center justify-center gap-3 pt-8 pb-4 flex-wrap">
          {arr.map((v, i) => {
            const active = i === f.l || i === f.r;
            return (
              <div key={i} className="relative flex flex-col items-center">
                {i === f.l && (
                  <div className="absolute -top-9 flex flex-col items-center text-sky-700 text-[11px] font-bold">
                    <span>L</span>
                    <CutePointerArrow className="w-3.5 h-4" />
                  </div>
                )}
                {i === f.r && (
                  <div className="absolute -top-9 flex flex-col items-center text-barbie-600 text-[11px] font-bold">
                    <span>R</span>
                    <CutePointerArrow className="w-3.5 h-4" />
                  </div>
                )}
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 font-mono-num font-bold transition-all ${
                    f.done && active
                      ? "border-amber-500 bg-amber-100 text-amber-900 scale-110"
                      : active
                        ? "border-barbie-600 bg-barbie-600 text-white scale-105"
                        : "border-pink-200 bg-white text-berry-950"
                  }`}
                >
                  {v}
                </div>
                <span className="mt-1 text-[11px] font-mono-num text-rose-ink">[{i}]</span>
              </div>
            );
          })}
        </div>
        <div className={`mt-4 rounded-xl border px-4 py-3 text-sm font-medium ${f.done ? "bg-amber-50 border-amber-300 text-amber-950" : "bg-white border-pink-200 text-berry-950"}`}>
          {f.note}
        </div>
      </div>

      <PlaybackControls
        step={step}
        total={frames.length}
        playing={playing}
        onTogglePlay={() => setPlaying((p) => !p)}
        onPrev={() => setStep((s) => Math.max(0, s - 1))}
        onNext={() => setStep((s) => Math.min(frames.length - 1, s + 1))}
        onReset={() => {
          setPlaying(false);
          setStep(0);
        }}
      />
    </div>
  );
}

/* ---------- 3. Call Stack & Recursion ---------- */
function RecursionViz() {
  const [n, setN] = useState(4);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const frames = useMemo(() => {
    const out: Array<{ stack: Array<{ label: string; state: string }>; note: string }> = [];
    const stack: Array<{ label: string; state: string }> = [];
    for (let k = n; k >= 1; k--) {
      stack.push({
        label: `factorial(${k})`,
        state: k === 1 ? "base case -> 1" : `waiting for ${k} * factorial(${k - 1})`,
      });
      out.push({
        stack: [...stack],
        note:
          k === 1
            ? "Hit base case! factorial(1) returns 1. Now unwinding begins."
            : `Pushed frame factorial(${k}) onto the call stack.`,
      });
    }
    let acc = 1;
    for (let k = 2; k <= n; k++) {
      stack.pop();
      acc *= k;
      stack[stack.length - 1] = {
        label: `factorial(${k})`,
        state: `returns ${k} * ${acc / k} = ${acc}`,
      };
      out.push({
        stack: [...stack],
        note: `Popped child frame -> factorial(${k}) computes and returns ${acc}!`,
      });
    }
    return out;
  }, [n]);

  useEffect(() => {
    setStep(0);
    setPlaying(false);
  }, [n]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStep((s) => {
        if (s >= frames.length - 1) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, 950);
    return () => window.clearInterval(id);
  }, [playing, frames.length]);

  const curr = frames[Math.min(step, frames.length - 1)];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-bold text-berry-950">
            Recursion Call Stack · factorial({n})
          </h3>
          <p className="text-sm text-rose-ink">Watch paused frames stack up, then unwind with computed values.</p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold">n =</span>
          {[3, 4, 5, 6].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setN(v)}
              className={`rounded-lg px-2.5 py-1.5 font-mono-num font-semibold ${
                n === v ? "bg-barbie-600 text-white" : "bg-pink-50 border border-pink-200 text-berry-950"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-[#fff8fc] border border-pink-200 p-6 min-h-[260px] flex flex-col justify-end gap-2.5">
        <div className="flex flex-col-reverse gap-2 max-w-md mx-auto w-full">
          {curr.stack.map((frame, i) => {
            const isTop = i === curr.stack.length - 1;
            return (
              <div
                key={`${frame.label}-${i}`}
                className={`rounded-2xl border px-4 py-3 flex items-center justify-between transition-all ${
                  isTop
                    ? "border-barbie-600 bg-barbie-600 text-white shadow-md"
                    : "border-pink-200 bg-white text-berry-950"
                }`}
              >
                <span className="font-mono-num font-bold text-sm">{frame.label}</span>
                <span className={`text-xs ${isTop ? "text-pink-100" : "text-rose-ink"}`}>
                  {frame.state}
                </span>
              </div>
            );
          })}
        </div>
        <div className="mt-4 rounded-xl bg-white border border-pink-200 px-4 py-3 text-sm text-berry-950">
          {curr.note}
        </div>
      </div>

      <PlaybackControls
        step={step}
        total={frames.length}
        playing={playing}
        onTogglePlay={() => setPlaying((p) => !p)}
        onPrev={() => setStep((s) => Math.max(0, s - 1))}
        onNext={() => setStep((s) => Math.min(frames.length - 1, s + 1))}
        onReset={() => {
          setPlaying(false);
          setStep(0);
        }}
      />
    </div>
  );
}

/* ---------- 4. Stack & Queue Interactive ---------- */
function StackQueueViz() {
  const [mode, setMode] = useState<"stack" | "queue">("stack");
  const [items, setItems] = useState<string[]>(["Pearl", "Ruby", "Rose"]);
  const [inputVal, setInputVal] = useState("Tiara");
  const [lastAction, setLastAction] = useState("Ready — try pushing or popping!");

  const pushItem = () => {
    const clean = inputVal.trim();
    if (!clean) return;
    setItems((prev) => [...prev, clean]);
    setLastAction(
      mode === "stack"
        ? `Pushed "${clean}" onto TOP (O(1))`
        : `Enqueued "${clean}" at REAR (O(1))`
    );
    const presets = ["Blush", "Opal", "Silk", "Bow", "Sakura", "Gem", "Petal"];
    setInputVal(presets[Math.floor(Math.random() * presets.length)]);
  };

  const popItem = () => {
    if (items.length === 0) {
      setLastAction("Cannot remove from an empty container!");
      return;
    }
    if (mode === "stack") {
      const removed = items[items.length - 1];
      setItems((prev) => prev.slice(0, -1));
      setLastAction(`Popped "${removed}" from TOP — LIFO (O(1))`);
    } else {
      const removed = items[0];
      setItems((prev) => prev.slice(1));
      setLastAction(`Dequeued "${removed}" from FRONT — FIFO (O(1) with deque)`);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-bold text-berry-950">
            {mode === "stack" ? "Stack · LIFO (Last In, First Out)" : "Queue · FIFO (First In, First Out)"}
          </h3>
          <p className="text-sm text-rose-ink">Add and remove items directly to feel the pointer difference.</p>
        </div>
        <div className="flex gap-1 p-1 rounded-xl bg-pink-100/80">
          {(["stack", "queue"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                mode === m ? "bg-white text-berry-950 shadow-sm" : "text-rose-ink"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <input
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Item value"
          className="rounded-xl border border-pink-200 bg-white px-3.5 py-2 text-sm text-berry-950 w-40"
        />
        <button
          type="button"
          onClick={pushItem}
          className="inline-flex items-center gap-1.5 rounded-xl bg-barbie-600 px-4 py-2 text-xs font-semibold text-white hover:bg-barbie-700"
        >
          <Plus className="h-3.5 w-3.5" />
          {mode === "stack" ? "Push" : "Enqueue"}
        </button>
        <button
          type="button"
          onClick={popItem}
          className="inline-flex items-center gap-1.5 rounded-xl border border-pink-300 bg-white px-4 py-2 text-xs font-semibold text-berry-950 hover:bg-pink-50"
        >
          <Trash2 className="h-3.5 w-3.5" />
          {mode === "stack" ? "Pop" : "Dequeue"}
        </button>
      </div>

      <div className="rounded-2xl bg-[#fff8fc] border border-pink-200 p-6 min-h-[210px] flex flex-col justify-center">
        {items.length === 0 ? (
          <p className="text-center text-sm text-rose-ink">Empty! Push a value above.</p>
        ) : mode === "stack" ? (
          <div className="flex flex-col-reverse gap-2 max-w-xs mx-auto w-full">
            {items.map((item, idx) => {
              const isTop = idx === items.length - 1;
              return (
                <div
                  key={`${item}-${idx}`}
                  className={`rounded-xl border-2 px-4 py-2.5 flex items-center justify-between font-semibold text-sm ${
                    isTop ? "border-barbie-600 bg-barbie-600 text-white" : "border-pink-200 bg-white text-berry-950"
                  }`}
                >
                  <span>{item}</span>
                  {isTop && <span className="text-[11px] font-bold">TOP</span>}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2.5 flex-wrap pt-6">
            {items.map((item, idx) => (
              <div key={`${item}-${idx}`} className="relative flex flex-col items-center">
                {idx === 0 && (
                  <span className="absolute -top-6 text-[11px] font-bold text-sky-700">FRONT</span>
                )}
                {idx === items.length - 1 && (
                  <span className="absolute -top-6 text-[11px] font-bold text-barbie-600">
                    {idx === 0 ? "FRONT/REAR" : "REAR"}
                  </span>
                )}
                <div className="rounded-xl border-2 border-pink-300 bg-white px-4 py-3 text-sm font-semibold text-berry-950 shadow-sm">
                  {item}
                </div>
              </div>
            ))}
          </div>
        )}
        <p className="mt-6 text-center text-xs font-medium text-rose-ink">{lastAction}</p>
      </div>
    </div>
  );
}

/* ---------- 5. Sorting Arena ---------- */
function SortingViz() {
  const initial = [38, 16, 48, 12, 29, 42, 21, 9];
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const frames = useMemo(() => {
    const a = [...initial];
    const list: Array<{ arr: number[]; cmp: [number, number]; note: string }> = [
      { arr: [...a], cmp: [-1, -1], note: "Unsorted array — Bubble Sort compares neighbors and swaps larger values right." },
    ];
    for (let i = 0; i < a.length - 1; i++) {
      for (let j = 0; j < a.length - 1 - i; j++) {
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          list.push({ arr: [...a], cmp: [j, j + 1], note: `Swapped index ${j} and ${j + 1} -> larger value bubbles right.` });
        } else {
          list.push({ arr: [...a], cmp: [j, j + 1], note: `Compared ${a[j]} <= ${a[j + 1]} -> already ordered.` });
        }
      }
    }
    list.push({ arr: [...a], cmp: [-1, -1], note: "Sorted completely! O(n^2) worst-case time, O(1) extra space." });
    return list;
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStep((s) => {
        if (s >= frames.length - 1) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, 360);
    return () => window.clearInterval(id);
  }, [playing, frames.length]);

  const f = frames[Math.min(step, frames.length - 1)];

  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-display text-xl font-bold text-berry-950">Sorting Arena · Bubble Sort</h3>
        <p className="text-sm text-rose-ink">Frame-by-frame neighbor comparison and swapping.</p>
      </div>
      <div className="rounded-2xl bg-[#fff8fc] border border-pink-200 p-6">
        <div className="flex items-end justify-center gap-3 h-48">
          {f.arr.map((v, i) => {
            const active = i === f.cmp[0] || i === f.cmp[1];
            return (
              <div key={i} className="flex flex-col items-center gap-1.5 flex-1 max-w-14">
                <span className="text-[11px] font-mono-num font-bold text-berry-950">{v}</span>
                <div
                  className={`w-full rounded-t-xl transition-all duration-200 ${
                    active ? "bg-barbie-600" : "bg-pink-300"
                  }`}
                  style={{ height: `${Math.max(18, v * 2.8)}px` }}
                />
              </div>
            );
          })}
        </div>
        <div className="mt-4 rounded-xl bg-white border border-pink-200 px-4 py-2.5 text-sm text-berry-950">
          {f.note}
        </div>
      </div>
      <PlaybackControls
        step={step}
        total={frames.length}
        playing={playing}
        onTogglePlay={() => setPlaying((p) => !p)}
        onPrev={() => setStep((s) => Math.max(0, s - 1))}
        onNext={() => setStep((s) => Math.min(frames.length - 1, s + 1))}
        onReset={() => {
          setPlaying(false);
          setStep(0);
        }}
      />
    </div>
  );
}

/* ---------- 6. Graph BFS / DFS ---------- */
function GraphViz() {
  const [algo, setAlgo] = useState<"bfs" | "dfs">("bfs");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const nodes = [
    { id: "A", x: 100, y: 110 },
    { id: "B", x: 230, y: 50 },
    { id: "C", x: 230, y: 170 },
    { id: "D", x: 370, y: 50 },
    { id: "E", x: 370, y: 170 },
    { id: "F", x: 500, y: 110 },
  ];
  const edges: Array<[string, string]> = [
    ["A", "B"],
    ["A", "C"],
    ["B", "D"],
    ["C", "E"],
    ["D", "F"],
    ["E", "F"],
    ["B", "E"],
  ];

  const order = algo === "bfs" ? ["A", "B", "C", "D", "E", "F"] : ["A", "B", "D", "F", "E", "C"];

  useEffect(() => {
    setStep(0);
    setPlaying(false);
  }, [algo]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStep((s) => {
        if (s >= order.length - 1) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, 850);
    return () => window.clearInterval(id);
  }, [playing, order.length]);

  const visited = order.slice(0, step + 1);
  const current = order[step];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-bold text-berry-950">
            Graph Traversal · {algo.toUpperCase()}
          </h3>
          <p className="text-sm text-rose-ink">
            {algo === "bfs"
              ? "Queue-powered layer-by-layer sweep (shortest unweighted path)."
              : "Stack-powered deep dive before backtracking."}
          </p>
        </div>
        <div className="flex gap-1 p-1 rounded-xl bg-pink-100/80">
          {(["bfs", "dfs"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setAlgo(m)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase ${
                algo === m ? "bg-white text-berry-950 shadow-sm" : "text-rose-ink"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-[#fff8fc] border border-pink-200 p-4 overflow-x-auto">
        <svg viewBox="0 0 600 220" className="w-full max-w-2xl mx-auto h-56">
          {edges.map(([u, v], i) => {
            const n1 = nodes.find((n) => n.id === u)!;
            const n2 = nodes.find((n) => n.id === v)!;
            const both = visited.includes(u) && visited.includes(v);
            return (
              <line
                key={i}
                x1={n1.x}
                y1={n1.y}
                x2={n2.x}
                y2={n2.y}
                stroke={both ? "#DB1A74" : "#F3B6D0"}
                strokeWidth={both ? 3.5 : 2}
              />
            );
          })}
          {nodes.map((node) => {
            const isCurr = node.id === current;
            const isVis = visited.includes(node.id);
            return (
              <g key={node.id}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isCurr ? 26 : 22}
                  fill={isCurr ? "#DB1A74" : isVis ? "#FBCFE8" : "#FFFFFF"}
                  stroke={isCurr ? "#9D174D" : "#EC4899"}
                  strokeWidth="2.5"
                />
                <text
                  x={node.x}
                  y={node.y + 5}
                  textAnchor="middle"
                  fill={isCurr ? "#FFFFFF" : "#3D0620"}
                  fontSize="14"
                  fontWeight="700"
                >
                  {node.id}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="mt-2 rounded-xl bg-white border border-pink-200 px-4 py-2.5 text-sm font-mono-num text-berry-950">
          Visited order: {visited.join(" -> ")}
        </div>
      </div>

      <PlaybackControls
        step={step}
        total={order.length}
        playing={playing}
        onTogglePlay={() => setPlaying((p) => !p)}
        onPrev={() => setStep((s) => Math.max(0, s - 1))}
        onNext={() => setStep((s) => Math.min(order.length - 1, s + 1))}
        onReset={() => {
          setPlaying(false);
          setStep(0);
        }}
      />
    </div>
  );
}

/* ---------- 7. DP Table ---------- */
function DpTableViz() {
  const dp = [1, 1, 2, 3, 5, 8, 13, 21];
  const [step, setStep] = useState(2);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStep((s) => {
        if (s >= dp.length - 1) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, 900);
    return () => window.clearInterval(id);
  }, [playing, dp.length]);

  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-display text-xl font-bold text-berry-950">
          DP Tabulation · Climbing Stairs
        </h3>
        <p className="text-sm text-rose-ink">
          Formula: <code className="font-mono-num font-semibold">dp[i] = dp[i - 1] + dp[i - 2]</code>
        </p>
      </div>
      <div className="rounded-2xl bg-[#fff8fc] border border-pink-200 p-6">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {dp.map((val, i) => {
            const filled = i <= step;
            const active = i === step;
            const dep = i === step - 1 || i === step - 2;
            return (
              <div key={i} className="flex flex-col items-center">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 font-mono-num font-bold transition-all ${
                    active
                      ? "border-barbie-600 bg-barbie-600 text-white scale-110 shadow-md"
                      : dep
                        ? "border-amber-400 bg-amber-50 text-amber-900"
                        : filled
                          ? "border-pink-300 bg-white text-berry-950"
                          : "border-dashed border-pink-200 bg-pink-50/40 text-pink-300"
                  }`}
                >
                  {filled ? val : "?"}
                </div>
                <span className="mt-1 text-[11px] font-mono-num text-rose-ink">dp[{i}]</span>
              </div>
            );
          })}
        </div>
        <div className="mt-5 rounded-xl bg-white border border-pink-200 px-4 py-3 text-sm text-berry-950 font-mono-num">
          {step < 2
            ? `Base case: dp[${step}] = ${dp[step]}`
            : `dp[${step}] = dp[${step - 1}] (${dp[step - 1]}) + dp[${step - 2}] (${dp[step - 2]}) = ${dp[step]}`}
        </div>
      </div>
      <PlaybackControls
        step={step}
        total={dp.length}
        playing={playing}
        onTogglePlay={() => setPlaying((p) => !p)}
        onPrev={() => setStep((s) => Math.max(0, s - 1))}
        onNext={() => setStep((s) => Math.min(dp.length - 1, s + 1))}
        onReset={() => {
          setPlaying(false);
          setStep(0);
        }}
      />
    </div>
  );
}

/* ---------- 8. Python Memory Model ---------- */
function MemoryModelViz() {
  const [scenario, setScenario] = useState<"alias" | "copy" | "immutable">("alias");

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-bold text-berry-950">
            Python Memory &amp; References
          </h3>
          <p className="text-sm text-rose-ink">Variables are name tags linked to heap objects — never rigid boxes.</p>
        </div>
        <div className="flex gap-1 p-1 rounded-xl bg-pink-100/80">
          {([
            ["alias", "b = a (Alias)"],
            ["copy", "b = a.copy()"],
            ["immutable", "Immutable Int"],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setScenario(id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${
                scenario === id ? "bg-white text-berry-950 shadow-sm" : "text-rose-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-[#fff8fc] border border-pink-200 p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <pre className="pink-code-surface rounded-2xl p-4 text-xs font-mono-num leading-6 overflow-x-auto">
          {scenario === "alias"
            ? `a = [10, 20]\nb = a\nb.append(30)\n# Both a and b -> [10, 20, 30]\n# a is b -> True`
            : scenario === "copy"
              ? `a = [10, 20]\nb = a.copy()\nb.append(30)\n# a -> [10, 20]\n# b -> [10, 20, 30]\n# a is b -> False`
              : `a = 5\nb = a\nb = b + 1\n# a -> 5 (unchanged!)\n# b -> 6 (new int object)`}
        </pre>

        <div className="space-y-3">
          {scenario === "alias" ? (
            <div className="flex items-center gap-4">
              <div className="space-y-2">
                <div className="rounded-xl border border-barbie-600 bg-white px-4 py-2 font-mono-num text-sm font-bold">a</div>
                <div className="rounded-xl border border-barbie-600 bg-white px-4 py-2 font-mono-num text-sm font-bold">b</div>
              </div>
              <div className="text-barbie-600 text-2xl font-bold">→</div>
              <div className="flex-1 rounded-2xl border-2 border-barbie-600 bg-pink-100 p-4 font-mono-num">
                <div className="text-[11px] text-rose-ink">0xA100 (shared list)</div>
                <div className="text-lg font-bold text-berry-950">[10, 20, 30]</div>
              </div>
            </div>
          ) : scenario === "copy" ? (
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <div className="rounded-xl border border-sky-500 bg-white px-4 py-2 font-mono-num text-sm font-bold">a</div>
                <span className="text-sky-600 font-bold text-xl">→</span>
                <div className="flex-1 rounded-2xl border-2 border-sky-400 bg-sky-50 p-3 font-mono-num">
                  <div className="text-[11px] text-sky-700">0xA100</div>
                  <div className="font-bold text-berry-950">[10, 20]</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="rounded-xl border border-barbie-600 bg-white px-4 py-2 font-mono-num text-sm font-bold">b</div>
                <span className="text-barbie-600 font-bold text-xl">→</span>
                <div className="flex-1 rounded-2xl border-2 border-barbie-500 bg-pink-100 p-3 font-mono-num">
                  <div className="text-[11px] text-barbie-700">0xB240 (new copy!)</div>
                  <div className="font-bold text-berry-950">[10, 20, 30]</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <div className="rounded-xl border border-emerald-500 bg-white px-4 py-2 font-mono-num text-sm font-bold">a</div>
                <span className="text-emerald-600 font-bold text-xl">→</span>
                <div className="flex-1 rounded-2xl border-2 border-emerald-400 bg-emerald-50 p-3 font-mono-num">
                  <div className="text-[11px] text-emerald-700">int (immutable)</div>
                  <div className="font-bold text-berry-950">5</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="rounded-xl border border-barbie-600 bg-white px-4 py-2 font-mono-num text-sm font-bold">b</div>
                <span className="text-barbie-600 font-bold text-xl">→</span>
                <div className="flex-1 rounded-2xl border-2 border-barbie-500 bg-pink-100 p-3 font-mono-num">
                  <div className="text-[11px] text-barbie-700">new int object</div>
                  <div className="font-bold text-berry-950">6</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function VisualLab({ initialTab = "binary-search" }: { initialTab?: VisualizerId }) {
  const [active, setActive] = useState<VisualizerId>(initialTab);

  useEffect(() => {
    setActive(initialTab);
  }, [initialTab]);

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-barbie-600">Interactive Visual Learning System</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-berry-950 mt-1">
            See Python &amp; DSA in Motion
          </h1>
        </div>
        <p className="text-sm text-rose-ink max-w-md">
          Step through pointers, call stacks, memory boxes, graph sweeps, and DP tables at your own pace.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-pink-100/80 border border-pink-200">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActive(t.id)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              active === t.id
                ? "bg-white text-berry-950 shadow-sm"
                : "text-rose-ink hover:text-berry-950"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="pink-surface rounded-3xl p-6 sm:p-8">
        {active === "binary-search" && <BinarySearchViz />}
        {active === "two-pointer" && <TwoPointerViz />}
        {active === "recursion" && <RecursionViz />}
        {active === "stack-queue" && <StackQueueViz />}
        {active === "sorting" && <SortingViz />}
        {active === "graph" && <GraphViz />}
        {active === "dp" && <DpTableViz />}
        {active === "memory" && <MemoryModelViz />}
      </div>
    </section>
  );
}
