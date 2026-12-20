import { useCallback, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Calibration, Choice, letterHeightMm, loadPxPerMm, shuffle, useKey, type TestProps, type TestResult } from "./shared";

// Sloan letters, the set used on standard clinical acuity charts.
const SLOAN = ["C", "D", "H", "K", "N", "O", "R", "S", "V", "Z"];
const LETTERS_PER_LINE = 3;
const PASS_PER_LINE = 2;
// Arial capital height is ~0.716 em; used to turn a letter height into a font size.
const CAP_HEIGHT_EM = 0.716;

export type AcuityMode = "distance" | "dmv" | "near";

const LINES: Record<AcuityMode, number[]> = {
  distance: [100, 70, 50, 40, 30, 25, 20, 15],
  dmv: [100, 70, 50, 40, 30, 25, 20],
  near: [100, 70, 50, 40, 30, 25, 20],
};

const RUNS: Record<AcuityMode, string[]> = {
  distance: ["Right eye (cover your left eye)", "Left eye (cover your right eye)"],
  dmv: ["Both eyes open"],
  near: ["Both eyes open"],
};

const metric = (d: number) => `6/${Math.round((d * 6) / 20)}`;
const label = (d: number | null) => (d === null ? "worse than 20/100" : `20/${d} (${metric(d)})`);

export default function AcuityTest({ mode, onComplete }: TestProps & { mode: AcuityMode }) {
  const [pxPerMm, setPxPerMm] = useState<number | null>(() => loadPxPerMm());
  const [calibrating, setCalibrating] = useState(() => loadPxPerMm() === null);
  const [distanceMm, setDistanceMm] = useState<number | null>(mode === "near" ? 400 : null);
  const [run, setRun] = useState(0);
  const [lineIdx, setLineIdx] = useState(0);
  const [shown, setShown] = useState<string[]>(() => shuffle(SLOAN).slice(0, LETTERS_PER_LINE));
  const [pos, setPos] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [best, setBest] = useState<(number | null)[]>([]);
  const [current, setCurrent] = useState<number | null>(null); // best line passed in this run

  const lines = LINES[mode];
  const runs = RUNS[mode];

  const finish = useCallback(
    (results: (number | null)[]) => {
      const rows: [string, string][] = runs.map((r, i) => [r.replace(/ \(.*\)/, ""), label(results[i])]);
      rows.push(["Test distance", `${(distanceMm! / 1000).toFixed(distanceMm! < 1000 ? 2 : 1)} m`]);
      const worst = results.reduce<number>((w, d) => Math.max(w, d ?? 200), 0);
      let r: TestResult;
      if (mode === "dmv") {
        const ok = (results[0] ?? 200) <= 40;
        r = ok
          ? { verdict: "You read the 20/40 line with both eyes", tone: "good", rows, advice: ["Many state DMV screenings check for 20/40 — open your state's page for its exact rule.", "Wear the glasses or contacts you drive with at the DMV, just as you did here."] }
          : { verdict: "You did not read the 20/40 line", tone: "see", rows, advice: ["Many states refer drivers below 20/40 to an eye care professional — book an eye exam before your DMV visit.", "If you tested without your glasses, try again wearing them."] };
      } else if (mode === "near") {
        const ok = (results[0] ?? 200) <= 40;
        r = ok
          ? { verdict: "Your reading-distance vision looks comfortable", tone: "good", rows, advice: ["If small print still feels tiring after a while, mention it at your next eye exam."] }
          : { verdict: "Small print at reading distance was hard to read", tone: "check", rows, advice: ["This is very common from the early-to-mid 40s (presbyopia). Reading glasses or an updated prescription often help.", "An eye exam can confirm the right strength."] };
      } else {
        const diff = results.length === 2 && results[0] !== null && results[1] !== null ? Math.abs(lines.indexOf(results[0]) - lines.indexOf(results[1])) : 0;
        if (worst > 40) r = { verdict: "At least one eye read worse than 20/40", tone: "see", rows, advice: ["Book an eye exam — glasses or an updated prescription often fix this.", "20/40 is the line many US states require for driving."] };
        else if (worst > 20 || diff >= 2) r = { verdict: "Close to normal, with room for improvement", tone: "check", rows, advice: [diff >= 2 ? "Your two eyes scored differently — worth mentioning at an eye exam." : "Slightly below 20/20 is common and not usually a concern.", "Retest in good light, with any glasses you normally wear."] };
        else r = { verdict: "Both eyes read the 20/20 line", tone: "good", rows, advice: ["Normal distance vision on this screening. Keep up regular eye exams."] };
      }
      onComplete(r);
    },
    [distanceMm, lines, mode, onComplete, runs],
  );

  const answer = useCallback(
    (letter: string) => {
      const ok = letter === shown[pos];
      const c = correct + (ok ? 1 : 0);
      if (pos + 1 < LETTERS_PER_LINE) {
        setPos(pos + 1);
        setCorrect(c);
        return;
      }
      // Line finished.
      const passed = c >= PASS_PER_LINE;
      const thisBest = passed ? lines[lineIdx] : current;
      const nextLine = lineIdx + 1;
      const runOver = !passed || nextLine >= lines.length;
      setShown(shuffle(SLOAN).slice(0, LETTERS_PER_LINE));
      setPos(0);
      setCorrect(0);
      if (!runOver) {
        setCurrent(thisBest);
        setLineIdx(nextLine);
        return;
      }
      const results = [...best, thisBest];
      if (run + 1 < runs.length) {
        setBest(results);
        setRun(run + 1);
        setLineIdx(0);
        setCurrent(null);
      } else {
        finish(results);
      }
    },
    [best, correct, current, finish, lineIdx, lines, pos, run, runs.length, shown],
  );

  useKey(
    useCallback(
      (e: KeyboardEvent) => {
        if (!distanceMm || calibrating) return;
        const k = e.key.toUpperCase();
        if (SLOAN.includes(k)) answer(k);
      },
      [answer, calibrating, distanceMm],
    ),
  );

  const fontPx = useMemo(() => {
    if (!pxPerMm || !distanceMm) return 0;
    return (letterHeightMm(distanceMm, lines[lineIdx]) * pxPerMm) / CAP_HEIGHT_EM;
  }, [distanceMm, lineIdx, lines, pxPerMm]);

  if (calibrating || !pxPerMm) {
    return (
      <Calibration
        onDone={(v) => {
          setPxPerMm(v);
          setCalibrating(false);
        }}
      />
    );
  }

  if (!distanceMm) {
    return (
      <div className="space-y-4">
        <h4 className="font-semibold text-medical-dark">Step 2: Choose your distance</h4>
        <p className="text-sm text-muted-foreground">
          Stand or sit this far from the screen, measured from your eyes. A tape measure helps — accuracy depends on it.
          At a distance, ask someone to tap the letters you call out, or use a keyboard.
        </p>
        <Choice
          options={[
            { label: "3 m (10 ft) — best", value: "3000" },
            { label: "2 m (6.5 ft)", value: "2000" },
            { label: "1.5 m (5 ft)", value: "1500" },
          ]}
          onPick={(v) => setDistanceMm(Number(v))}
        />
        <button className="text-xs text-primary underline" onClick={() => setCalibrating(true)}>
          Re-size my screen
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-center">
      <p className="text-sm font-medium text-medical-dark">{runs[run]}</p>
      <p className="text-xs text-muted-foreground">
        {mode === "near" ? "Hold the screen 40 cm (16 in) from your eyes. " : ""}
        Line 20/{lines[lineIdx]} · letter {pos + 1} of {LETTERS_PER_LINE}
      </p>
      <div className="flex items-center justify-center min-h-[140px] overflow-hidden">
        <span
          style={{ fontSize: `${fontPx}px`, lineHeight: 1, fontFamily: "Arial, Helvetica, sans-serif", fontWeight: 700, letterSpacing: 0 }}
          className="text-black select-none"
          aria-hidden="true"
        >
          {shown[pos]}
        </span>
      </div>
      <p className="text-xs text-muted-foreground">Which letter is it? Guess if you're not sure.</p>
      <div className="grid grid-cols-5 gap-2 max-w-xs mx-auto">
        {SLOAN.map((l) => (
          <Button key={l} variant="outline" onClick={() => answer(l)} className="font-bold">
            {l}
          </Button>
        ))}
      </div>
    </div>
  );
}
