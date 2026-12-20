import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Calibration, loadPxPerMm, shuffle, type TestProps, type TestResult } from "./shared";

// Screen-based visual field screening. One eye at a time, the user fixates a
// central dot at a set viewing distance while small targets flash briefly at
// known angles. Catch trials (no target) measure false "seen" responses.
// A screen only covers part of the field, so the result reports exactly how
// many degrees were tested instead of claiming a full field.

const VIEW_MM = 300; // 30 cm viewing distance
const FLASH_MS = 200;
const WINDOW_MS = 1300;
const TARGET_MM = 3;
const QUADS = ["upper right", "lower right", "lower left", "upper left"] as const;

interface Trial { x: number; y: number; deg: number; quad: number; catch?: boolean }
interface EyeResult { eye: string; seen: number; total: number; missedByQuad: number[]; falsePos: number; maxDeg: number }

function buildTrials(eye: "right" | "left", pxPerMm: number): Trial[] {
  const w = window.innerWidth / 2 - 24;
  const h = window.innerHeight / 2 - 24;
  const toDeg = (px: number) => (Math.atan(px / pxPerMm / VIEW_MM) * 180) / Math.PI;
  const trials: Trial[] = [];
  for (const ring of [0.35, 0.68, 1]) {
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4 + Math.PI / 8; // off the meridians
      const x = Math.cos(a) * w * ring;
      const y = -Math.sin(a) * h * ring;
      const deg = toDeg(Math.hypot(x, y));
      const temporal = eye === "right" ? x > 0 : x < 0;
      // Skip the normal blind spot (about 12–18° temporal, near the horizontal).
      if (temporal && deg > 11 && deg < 19 && Math.abs(y / pxPerMm) < VIEW_MM * Math.tan((5 * Math.PI) / 180)) continue;
      const quad = x >= 0 ? (y < 0 ? 0 : 1) : y >= 0 ? 2 : 3;
      trials.push({ x, y, deg, quad });
    }
  }
  for (let c = 0; c < 4; c++) trials.push({ x: 0, y: 0, deg: 0, quad: 0, catch: true });
  return shuffle(trials);
}

export default function PeripheralTest({ onComplete, setFullscreen }: TestProps) {
  const [pxPerMm, setPxPerMm] = useState<number | null>(() => loadPxPerMm());
  const [stage, setStage] = useState<"setup" | "ready" | "running">(() => (loadPxPerMm() ? "ready" : "setup"));
  const [eye, setEye] = useState<"right" | "left">("right");
  const [flash, setFlash] = useState<Trial | null>(null);
  const [count, setCount] = useState(0);
  const results = useRef<EyeResult[]>([]);
  const trials = useRef<Trial[]>([]);
  const idx = useRef(0);
  const responded = useRef(false);
  const tally = useRef<EyeResult | null>(null);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clearTimers, []);
  useEffect(() => {
    setFullscreen?.(stage === "running");
    return () => setFullscreen?.(false);
  }, [setFullscreen, stage]);

  const finishAll = useCallback(() => {
    const rows: [string, string][] = results.current.map((r) => [`${r.eye} eye`, `${r.seen} of ${r.total} targets seen`]);
    const maxDeg = Math.round(Math.max(...results.current.map((r) => r.maxDeg)));
    rows.push(["Area tested", `about ${maxDeg}° from centre (limited by screen size)`]);
    const fp = results.current.reduce((s, r) => s + r.falsePos, 0);
    rows.push(["Unreliable responses", `${fp} of 8 blank checks`]);
    const clusters = results.current.flatMap((r) => r.missedByQuad.map((m, q) => (m >= 2 ? `${r.eye} eye, ${QUADS[q]}` : null))).filter(Boolean) as string[];
    const missed = results.current.reduce((s, r) => s + (r.total - r.seen), 0);
    let res: TestResult;
    if (fp >= 3) {
      res = { verdict: "Result unreliable — several blank checks were marked as seen", tone: "check", rows, advice: ["Retake the test, keep your eye on the red dot, and only respond when you're sure you saw a flash."] };
    } else if (clusters.length) {
      res = { verdict: "Missed targets were grouped in one area", tone: "see", rows: [...rows, ["Area with misses", clusters.join("; ")]], advice: ["Grouped misses can be a sign of a visual field problem. Book a comprehensive eye exam, where a clinical visual field test can check this properly.", "Sudden loss of side vision needs urgent care."] };
    } else if (missed > 2) {
      res = { verdict: "A few scattered targets were missed", tone: "check", rows, advice: ["Scattered misses are often due to attention or blinking. Retake in a dim, quiet room; if misses repeat, mention it at an eye exam."] };
    } else {
      res = { verdict: "No missed areas in the part of the field this screen could test", tone: "good", rows, advice: ["A screen can only test the central part of your field. Regular eye exams, including a clinical visual field test when advised, remain important — especially with a family history of glaucoma."] };
    }
    onComplete(res);
  }, [onComplete]);

  const next = useCallback(() => {
    const t = tally.current!;
    if (idx.current >= trials.current.length) {
      results.current.push(t);
      setStage("ready");
      setFlash(null);
      if (results.current.length === 2) finishAll();
      else setEye("left");
      return;
    }
    const trial = trials.current[idx.current++];
    setCount(idx.current);
    responded.current = false;
    const wait = 900 + Math.random() * 1100;
    timers.current.push(
      window.setTimeout(() => {
        setFlash(trial);
        timers.current.push(window.setTimeout(() => setFlash(null), FLASH_MS));
        timers.current.push(
          window.setTimeout(() => {
            if (trial.catch) {
              if (responded.current) t.falsePos++;
            } else if (responded.current) {
              t.seen++;
            } else {
              t.missedByQuad[trial.quad]++;
            }
            next();
          }, WINDOW_MS),
        );
      }, wait),
    );
  }, [finishAll]);

  const start = () => {
    if (!pxPerMm) return;
    trials.current = buildTrials(eye, pxPerMm);
    idx.current = 0;
    const real = trials.current.filter((t) => !t.catch);
    tally.current = { eye: eye === "right" ? "Right" : "Left", seen: 0, total: real.length, missedByQuad: [0, 0, 0, 0], falsePos: 0, maxDeg: Math.max(...real.map((t) => t.deg)) };
    setStage("running");
    next();
  };

  const respond = useCallback(() => {
    responded.current = true;
  }, []);

  useEffect(() => {
    if (stage !== "running") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        respond();
      }
      if (e.key === "Escape") {
        clearTimers();
        setStage("ready");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [respond, stage]);

  if (stage === "setup" || !pxPerMm) {
    return <Calibration onDone={(v) => { setPxPerMm(v); setStage("ready"); }} />;
  }

  if (stage === "ready") {
    return (
      <div className="space-y-4">
        <h4 className="font-semibold text-medical-dark">{eye === "right" ? "Right eye" : "Left eye"}: cover your {eye === "right" ? "left" : "right"} eye</h4>
        <ul className="text-sm text-muted-foreground space-y-1 list-disc pl-5">
          <li>Use a computer screen if you can — a bigger screen tests more of your field.</li>
          <li>Sit with your eyes 30 cm (12 in, about a ruler's length) from the screen, centred on it.</li>
          <li>Keep looking at the red dot the whole time. Don't look around for the flashes.</li>
          <li>Press the space bar or tap anywhere as soon as you see a small grey flash. Some rounds have no flash.</li>
        </ul>
        <Button className="w-full" variant="hero" onClick={start}>Start {eye} eye (about 1 minute)</Button>
      </div>
    );
  }

  const pxTarget = TARGET_MM * pxPerMm;
  return (
    <div
      className="absolute inset-0 z-[100] bg-neutral-300 cursor-pointer select-none"
      onPointerDown={respond}
      role="button"
      aria-label="Tap when you see a flash"
    >
      <div className="absolute left-1/2 top-1/2 w-3 h-3 -ml-1.5 -mt-1.5 rounded-full bg-red-600" />
      {flash && !flash.catch && (
        <div
          className="absolute rounded-full bg-neutral-500"
          style={{ width: pxTarget, height: pxTarget, left: `calc(50% + ${flash.x - pxTarget / 2}px)`, top: `calc(50% + ${flash.y - pxTarget / 2}px)` }}
        />
      )}
      <p className="absolute bottom-3 left-0 right-0 text-center text-xs text-neutral-600">
        {count} / {trials.current.length} · Esc to stop
      </p>
    </div>
  );
}
