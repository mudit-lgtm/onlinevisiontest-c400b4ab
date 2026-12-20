import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

// Result every test hands back to the modal.
export type Tone = "good" | "check" | "see";
export interface TestResult {
  verdict: string;
  tone: Tone;
  rows: [string, string][];
  advice: string[];
}

export interface TestProps {
  onComplete: (result: TestResult) => void;
  // Lets a test take over the whole screen (the peripheral test needs it).
  setFullscreen?: (on: boolean) => void;
}

// ---------- Screen calibration ----------
// Physical sizes need CSS pixels per millimetre. The user resizes a box to
// match a standard bank card (85.60 mm × 53.98 mm, ISO/IEC 7810 ID-1).
const CARD_W_MM = 85.6;
const CARD_H_MM = 53.98;
const STORAGE_KEY = "ovt.pxPerMm";

export function loadPxPerMm(): number | null {
  try {
    const v = Number(window.localStorage.getItem(STORAGE_KEY));
    return v > 1 && v < 30 ? v : null;
  } catch {
    return null;
  }
}

function savePxPerMm(v: number) {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(v));
  } catch {
    /* storage unavailable: calibration just isn't remembered */
  }
}

export function Calibration({ onDone }: { onDone: (pxPerMm: number) => void }) {
  const saved = loadPxPerMm();
  const [widthPx, setWidthPx] = useState(() => Math.round((saved ?? 3.78) * CARD_W_MM));
  const maxW = typeof window !== "undefined" ? Math.min(560, window.innerWidth - 80) : 560;

  return (
    <div className="space-y-4">
      <h4 className="font-semibold text-medical-dark">Step 1: Size your screen</h4>
      <p className="text-sm text-muted-foreground">
        Hold any bank card, ID card or library card against the screen and drag the slider until the blue box is exactly the
        same size as the card. This lets the test draw letters and targets at their true physical size.
      </p>
      <div className="flex justify-center py-2 overflow-hidden">
        <div
          className="rounded-lg border-2 border-primary bg-primary/10"
          style={{ width: widthPx, height: (widthPx * CARD_H_MM) / CARD_W_MM }}
          aria-label="Card-sized box"
        />
      </div>
      <input
        type="range"
        min={150}
        max={maxW}
        value={Math.min(widthPx, maxW)}
        onChange={(e) => setWidthPx(Number(e.target.value))}
        className="w-full"
        aria-label="Box size"
      />
      <Button
        className="w-full"
        variant="hero"
        onClick={() => {
          const v = widthPx / CARD_W_MM;
          savePxPerMm(v);
          onDone(v);
        }}
      >
        The box matches my card
      </Button>
    </div>
  );
}

// Height in mm of a letter subtending 5 arcminutes × (denominator / 20) at a distance.
export function letterHeightMm(distanceMm: number, denominator: number): number {
  const fiveArcMin = (5 / 60) * (Math.PI / 180);
  return distanceMm * Math.tan(fiveArcMin) * (denominator / 20);
}

export function useKey(handler: (e: KeyboardEvent) => void) {
  useEffect(() => {
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handler]);
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function Choice({ options, onPick }: { options: { label: string; value: string }[]; onPick: (v: string) => void }) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {options.map((o) => (
        <Button key={o.value} variant="outline" onClick={() => onPick(o.value)}>
          {o.label}
        </Button>
      ))}
    </div>
  );
}
