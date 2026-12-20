import { useEffect, useMemo, useRef, useState } from "react";
import { Choice, shuffle, type TestProps } from "./shared";

// Ishihara-style screening plates, generated in the browser. The number is
// drawn only through dot colour: figure and background dots share similar
// brightness and differ in hue along the red–green confusion axis, so the
// number is hard to see for people with red–green colour deficiency.
// Plate 1 is a high-contrast demonstration plate everyone should read.

interface Plate {
  digit: number;
  figure: string[];
  ground: string[];
}

const DEMO: Pick<Plate, "figure" | "ground"> = {
  figure: ["#c0392b", "#d35400", "#b03a2e"],
  ground: ["#d5d8dc", "#bfc5ca", "#e5e7e9"],
};
// Red–green confusion palettes (similar lightness, different hue).
const CONFUSION: Pick<Plate, "figure" | "ground">[] = [
  { figure: ["#d98b5f", "#e09a6b", "#cf7f55"], ground: ["#9fb06a", "#a9b873", "#94a862"] },
  { figure: ["#c9a24d", "#d4ad58", "#bf9845"], ground: ["#d98977", "#e0937f", "#cf806e"] },
  { figure: ["#8fa86a", "#9bb274", "#86a062"], ground: ["#d1936a", "#d99d73", "#c98a62"] },
];

const PLATES = 8;

function makePlates(): Plate[] {
  const digits = shuffle([2, 3, 5, 6, 7, 8, 9, 4]);
  return digits.slice(0, PLATES).map((digit, i) =>
    i === 0 ? { digit: 12, ...DEMO } : { digit, ...CONFUSION[i % CONFUSION.length] },
  );
}

function drawPlate(canvas: HTMLCanvasElement, plate: Plate) {
  const size = 320;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = `${size}px`;
  canvas.style.height = `${size}px`;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Mask of the digit.
  const mask = document.createElement("canvas");
  mask.width = size;
  mask.height = size;
  const m = mask.getContext("2d")!;
  m.fillStyle = "#000";
  m.font = `bold ${plate.digit > 9 ? 150 : 190}px Arial, Helvetica, sans-serif`;
  m.textAlign = "center";
  m.textBaseline = "middle";
  m.fillText(String(plate.digit), size / 2, size / 2 + 8);
  const data = m.getImageData(0, 0, size, size).data;
  const inFigure = (x: number, y: number) => data[(Math.floor(y) * size + Math.floor(x)) * 4 + 3] > 128;

  ctx.clearRect(0, 0, size, size);
  const r0 = size / 2 - 4;
  const placed: [number, number, number][] = [];
  let tries = 0;
  while (tries < 12000 && placed.length < 1100) {
    tries++;
    const rad = 3 + Math.random() * 6;
    const a = Math.random() * Math.PI * 2;
    const d = Math.sqrt(Math.random()) * (r0 - rad);
    const x = size / 2 + Math.cos(a) * d;
    const y = size / 2 + Math.sin(a) * d;
    if (placed.some(([px, py, pr]) => (px - x) ** 2 + (py - y) ** 2 < (pr + rad + 1) ** 2)) continue;
    placed.push([x, y, rad]);
    const pal = inFigure(x, y) ? plate.figure : plate.ground;
    ctx.fillStyle = pal[Math.floor(Math.random() * pal.length)];
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }
}

export default function ColorPlates({ onComplete }: TestProps) {
  const plates = useMemo(makePlates, []);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (ref.current) drawPlate(ref.current, plates[i]);
  }, [i, plates]);

  const options = useMemo(() => {
    const p = plates[i];
    const others = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 74].filter((n) => n !== p.digit)).slice(0, 3);
    return [...shuffle([p.digit, ...others]).map((n) => ({ label: String(n), value: String(n) })), { label: "No number", value: "none" }];
  }, [i, plates]);

  const pick = (v: string) => {
    const next = [...answers, v === String(plates[i].digit)];
    if (i + 1 < plates.length) {
      setAnswers(next);
      setI(i + 1);
      return;
    }
    const demoOk = next[0];
    const score = next.slice(1).filter(Boolean).length;
    const total = plates.length - 1;
    const rows: [string, string][] = [["Screening plates read", `${score} of ${total}`], ["Demonstration plate", demoOk ? "Read" : "Not read"]];
    if (!demoOk) {
      onComplete({ verdict: "Result unclear — the demonstration plate wasn't read", tone: "check", rows, advice: ["Check your screen brightness and that colour filters / night mode are off, then retake the test."] });
    } else if (score >= total - 1) {
      onComplete({ verdict: "No sign of red–green colour deficiency on this screening", tone: "good", rows, advice: ["Screen colours vary, so this is a screening only."] });
    } else if (score >= total - 3) {
      onComplete({ verdict: "Borderline — some plates were missed", tone: "check", rows, advice: ["Retake with night mode off and brightness up. If you still miss plates, ask an eye care professional for a colour vision test."] });
    } else {
      onComplete({ verdict: "Possible red–green colour deficiency", tone: "see", rows, advice: ["An eye care professional can confirm this with a clinical colour vision test.", "Colour deficiency is common (especially in men) and doesn't stop most people from driving."] });
    }
  };

  return (
    <div className="space-y-4 text-center">
      <p className="text-xs text-muted-foreground">Plate {i + 1} of {plates.length}{i === 0 ? " · demonstration plate" : ""}</p>
      <canvas ref={ref} className="mx-auto rounded-full" aria-label="Colour dot plate" />
      <p className="text-sm text-muted-foreground">Which number do you see in the dots?</p>
      <Choice options={options} onPick={pick} />
    </div>
  );
}
