import { useCallback, useState, type ComponentType } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, CheckCircle, Download, Eye, Palette, Target, Car, Glasses, Monitor, Users } from "lucide-react";
import AcuityTest from "@/components/tests/AcuityTest";
import ColorPlates from "@/components/tests/ColorPlates";
import PeripheralTest from "@/components/tests/PeripheralTest";
import RefractionCheck from "@/components/tests/RefractionCheck";
import BinocularTest from "@/components/tests/BinocularTest";
import type { TestProps, TestResult } from "@/components/tests/shared";

interface VisionTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  testType: string;
}

interface TestDef {
  icon: ComponentType<{ className?: string }>;
  title: string;
  intro: string;
  needs: string[];
  Component: ComponentType<TestProps>;
}

const TESTS: Record<string, TestDef> = {
  "20/20 Vision Test Online": {
    icon: Eye,
    title: "Distance Vision (Snellen-style) Test",
    intro: "Each eye reads letters drawn at true size for your distance, from 20/100 down to 20/15.",
    needs: ["A card the size of a bank card, to size your screen", "1.5–3 m (5–10 ft) of space, ideally a tape measure", "Someone to tap the letters you call out, or a keyboard", "About 3 minutes"],
    Component: (p) => <AcuityTest mode="distance" {...p} />,
  },
  "DMV Vision Test Online": {
    icon: Car,
    title: "DMV-Style Vision Practice",
    intro: "Practice reading letters down to the 20/40 line that many state DMV screenings check, with both eyes open.",
    needs: ["A card the size of a bank card, to size your screen", "1.5–3 m (5–10 ft) of space", "The glasses or contacts you drive with", "About 2 minutes"],
    Component: (p) => <AcuityTest mode="dmv" {...p} />,
  },
  "Near Vision Test Online": {
    icon: Monitor,
    title: "Near Vision (Reading Distance) Test",
    intro: "Letters drawn at true size for 40 cm (16 in), the usual reading distance — works best on a phone.",
    needs: ["A card the size of a bank card, to size your screen", "Your phone or tablet held 40 cm from your eyes", "Any reading glasses you use", "About 2 minutes"],
    Component: (p) => <AcuityTest mode="near" {...p} />,
  },
  "Color Vision Test Online": {
    icon: Palette,
    title: "Colour Vision Screening (Ishihara-style)",
    intro: "Eight dot plates with a number hidden only by colour. The first plate is a demonstration everyone should read.",
    needs: ["Screen brightness up; night mode and colour filters off", "About 2 minutes"],
    Component: ColorPlates,
  },
  "Peripheral Vision Test": {
    icon: Target,
    title: "Visual Field Screening",
    intro: "One eye at a time, keep looking at a centre dot and respond to brief flashes around it. The test reports how much of your field your screen could cover.",
    needs: ["A computer screen (a phone tests only a small area)", "A card the size of a bank card, to size your screen", "A dim, quiet room", "About 3 minutes"],
    Component: PeripheralTest,
  },
  "Prescription Vision Test": {
    icon: Glasses,
    title: "Focus Check (Red-Green + Astigmatism Dial)",
    intro: "Two screening checks used in eye exams: the red-green duochrome test and an astigmatism line dial, one eye at a time.",
    needs: ["Any distance glasses you use", "About 1.5 m (5 ft) from the screen", "About 2 minutes"],
    Component: RefractionCheck,
  },
  "Binocular Vision Test": {
    icon: Users,
    title: "Binocular Vision Screening",
    intro: "Four guided checks of how your eyes work together: eye dominance, convergence (pen test), double vision and reading comfort.",
    needs: ["A pen", "A ruler or tape measure", "A helper is useful for the pen test", "About 3 minutes"],
    Component: BinocularTest,
  },
};

const TONE = {
  good: { icon: CheckCircle, color: "text-trust-green" },
  check: { icon: AlertTriangle, color: "text-amber-600" },
  see: { icon: AlertTriangle, color: "text-red-600" },
};

const VisionTestModal = ({ isOpen, onClose, testType }: VisionTestModalProps) => {
  const def = TESTS[testType] ?? TESTS["20/20 Vision Test Online"];
  const [phase, setPhase] = useState<"intro" | "testing" | "results">("intro");
  const [result, setResult] = useState<TestResult | null>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const Icon = def.icon;
  const Test = def.Component;

  const done = useCallback((r: TestResult) => {
    setResult(r);
    setPhase("results");
  }, []);

  const restart = () => {
    setResult(null);
    setPhase("intro");
    setRunKey((k) => k + 1);
  };

  const download = () => {
    if (!result) return;
    const text = [
      `${def.title} — screening result`,
      `Date: ${new Date().toLocaleString()}`,
      "",
      result.verdict,
      "",
      ...result.rows.map(([k, v]) => `${k}: ${v}`),
      "",
      ...result.advice.map((a) => `- ${a}`),
      "",
      "This is a self-screening result, not a medical diagnosis or an official document.",
      "No DMV or eye care provider accepts it. See a licensed optometrist or ophthalmologist for an eye exam.",
    ].join("\n");
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `vision-screening-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const tone = result ? TONE[result.tone] : null;

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(o) => {
        if (!o) {
          restart();
          onClose();
        }
      }}
    >
      <DialogContent
        className={fullscreen ? "max-w-none w-screen h-screen max-h-none left-0 top-0 translate-x-0 translate-y-0 p-0 rounded-none" : "max-w-2xl max-h-[90vh] overflow-y-auto"}
        onEscapeKeyDown={(e) => fullscreen && e.preventDefault()}
      >
        {!fullscreen && (
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <Icon className="w-6 h-6 text-primary" />
              <span>{def.title}</span>
            </DialogTitle>
          </DialogHeader>
        )}

        {phase === "intro" && (
          <Card>
            <CardContent className="p-6 space-y-4">
              <p className="text-muted-foreground">{def.intro}</p>
              <div>
                <h4 className="font-semibold text-medical-dark mb-2">You'll need</h4>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc pl-5">
                  {def.needs.map((n) => <li key={n}>{n}</li>)}
                </ul>
              </div>
              <p className="text-xs text-muted-foreground">
                Self-screening only — not a medical diagnosis, and not accepted by any DMV.
              </p>
              <Button onClick={() => setPhase("testing")} className="w-full" variant="hero">Begin</Button>
            </CardContent>
          </Card>
        )}

        {phase === "testing" && (
          <div className={fullscreen ? "relative w-full h-full" : ""}>
            <Test key={runKey} onComplete={done} setFullscreen={setFullscreen} />
          </div>
        )}

        {phase === "results" && result && tone && (
          <Card>
            <CardContent className="p-6 space-y-5">
              <div className="text-center">
                <tone.icon className={`w-12 h-12 mx-auto mb-3 ${tone.color}`} />
                <h3 className="text-lg font-semibold text-medical-dark">{result.verdict}</h3>
              </div>
              <div className="bg-medical-light p-4 rounded-lg space-y-2">
                {result.rows.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 text-sm">
                    <span className="text-muted-foreground">{k}</span>
                    <span className="font-medium text-medical-dark text-right">{v}</span>
                  </div>
                ))}
              </div>
              <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-5">
                {result.advice.map((a) => <li key={a}>{a}</li>)}
              </ul>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button onClick={download} className="flex-1" variant="hero">
                  <Download className="w-4 h-4 mr-2" /> Save result
                </Button>
                <Button onClick={restart} variant="outline" className="flex-1">Retake</Button>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                Screening only — not a diagnosis or an official document. For an eye exam, see a licensed optometrist or ophthalmologist.
              </p>
            </CardContent>
          </Card>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default VisionTestModal;
