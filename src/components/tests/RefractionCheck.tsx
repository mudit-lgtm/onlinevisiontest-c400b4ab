import { useState } from "react";
import { Choice, type TestProps, type TestResult } from "./shared";

// Two standard screening checks used in eye exams, one eye at a time:
//  - Duochrome (red-green) test: letters on red vs green backgrounds.
//    Red clearer suggests the eye focuses too far forward (nearsighted, or
//    distance glasses too weak); green clearer suggests the opposite.
//  - Astigmatism dial: lines in some directions looking darker suggests
//    astigmatism.
// The test does not and cannot output a glasses prescription.

type Eye = "Right" | "Left";
const STEPS: { kind: "duo" | "dial"; eye: Eye }[] = [
  { kind: "duo", eye: "Right" },
  { kind: "duo", eye: "Left" },
  { kind: "dial", eye: "Right" },
  { kind: "dial", eye: "Left" },
];

function Duochrome() {
  const letters = ["E", "O", "Z", "H", "C"];
  return (
    <div className="flex w-full max-w-sm mx-auto rounded overflow-hidden" aria-label="Red and green letter panels">
      {["#e00000", "#00a000"].map((bg) => (
        <div key={bg} className="flex-1 py-6 flex items-center justify-center gap-2" style={{ background: bg }}>
          {letters.slice(0, 3).map((l) => (
            <span key={l} className="text-black font-bold" style={{ fontSize: 30, fontFamily: "Arial, sans-serif" }}>{l}</span>
          ))}
        </div>
      ))}
    </div>
  );
}

function Dial() {
  const lines = Array.from({ length: 12 }, (_, i) => (i * 15 * Math.PI) / 180);
  return (
    <svg viewBox="-110 -110 220 220" className="w-56 h-56 mx-auto" aria-label="Astigmatism line dial">
      {lines.map((a, i) =>
        [-3, 0, 3].map((off) => {
          const dx = Math.cos(a + Math.PI / 2) * off;
          const dy = Math.sin(a + Math.PI / 2) * off;
          return (
            <line
              key={`${i}-${off}`}
              x1={Math.cos(a) * 100 + dx}
              y1={-Math.sin(a) * 100 + dy}
              x2={-Math.cos(a) * 100 + dx}
              y2={Math.sin(a) * 100 + dy}
              stroke="#000"
              strokeWidth={1.2}
            />
          );
        }),
      )}
      <circle r={12} fill="#fff" />
    </svg>
  );
}

export default function RefractionCheck({ onComplete }: TestProps) {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const step = STEPS[i];

  const pick = (v: string) => {
    const next = [...answers, v];
    if (i + 1 < STEPS.length) {
      setAnswers(next);
      setI(i + 1);
      return;
    }
    const rows: [string, string][] = [];
    const advice: string[] = [];
    let flags = 0;
    STEPS.forEach((s, k) => {
      const a = next[k];
      if (s.kind === "duo") {
        rows.push([`${s.eye} eye, red–green`, a === "red" ? "Red side sharper" : a === "green" ? "Green side sharper" : "About equal"]);
        if (a !== "same") flags++;
      } else {
        rows.push([`${s.eye} eye, line dial`, a === "uneven" ? "Some lines darker" : "All lines even"]);
        if (a === "uneven") flags++;
      }
    });
    if (next.slice(0, 2).includes("red")) advice.push("Red sharper can mean nearsightedness, or that your current distance glasses are too weak.");
    if (next.slice(0, 2).includes("green")) advice.push("Green sharper can mean farsightedness, or that your current glasses are too strong.");
    if (next.slice(2).includes("uneven")) advice.push("Uneven lines on the dial can be a sign of astigmatism.");
    advice.push("An online test can't measure a glasses prescription — only an eye exam can. Use these results as a reason to book one, or to know your glasses are still doing their job.");
    const result: TestResult = flags
      ? { verdict: "Signs that your focus may not be fully corrected", tone: "check", rows, advice }
      : { verdict: "No signs of focusing error on these checks", tone: "good", rows, advice: advice.slice(-1) };
    onComplete(result);
  };

  return (
    <div className="space-y-4 text-center">
      <p className="text-xs text-muted-foreground">Check {i + 1} of {STEPS.length}</p>
      <p className="text-sm font-medium text-medical-dark">
        {step.eye} eye — cover your {step.eye === "Right" ? "left" : "right"} eye. Sit about 1.5 m (5 ft) away, wearing any distance glasses you use.
      </p>
      {step.kind === "duo" ? <Duochrome /> : <Dial />}
      <p className="text-sm text-muted-foreground">
        {step.kind === "duo" ? "Which side's letters look sharper and blacker?" : "Do all the lines look equally dark and sharp?"}
      </p>
      {step.kind === "duo" ? (
        <Choice options={[{ label: "Red side", value: "red" }, { label: "Green side", value: "green" }, { label: "About the same", value: "same" }]} onPick={pick} />
      ) : (
        <Choice options={[{ label: "All even", value: "even" }, { label: "Some lines darker", value: "uneven" }]} onPick={pick} />
      )}
    </div>
  );
}
