import { useState } from "react";
import { Choice, type TestProps, type TestResult } from "./shared";

// Guided at-home binocular vision screening:
//  1. Eye dominance (hole-in-the-hands test)
//  2. Near point of convergence (pen push-up test) — a near point further
//     than about 10 cm is a common finding in convergence insufficiency.
//  3. Double vision history
//  4. Reading-comfort symptoms
// It flags reasons to see an eye care professional; it does not diagnose.

interface Step { title: string; how: string[]; question: string; options: { label: string; value: string }[] }

const STEPS: Step[] = [
  {
    title: "Which eye is dominant?",
    how: [
      "Stretch both arms out and make a small triangle-shaped gap between your hands.",
      "With both eyes open, look through the gap at a distant object, like a door handle.",
      "Close your left eye. If the object stays in the gap, your right eye is dominant. If it jumps out, try closing your right eye instead.",
    ],
    question: "Which eye kept the object in the gap?",
    options: [{ label: "Right eye", value: "right" }, { label: "Left eye", value: "left" }, { label: "Can't tell", value: "unsure" }],
  },
  {
    title: "How close can your eyes team up?",
    how: [
      "Hold a pen at arm's length, level with your nose, and look at its tip with both eyes.",
      "Slowly bring it toward the bridge of your nose, keeping the tip single and clear.",
      "Stop when the tip turns into two, or a helper sees one eye drift outward. Note the distance from your nose.",
      "Do it three times and use the furthest distance.",
    ],
    question: "Where did the pen tip turn double?",
    options: [
      { label: "Closer than 6 cm (2½ in)", value: "near" },
      { label: "6–10 cm (2½–4 in)", value: "mid" },
      { label: "Further than 10 cm (4 in)", value: "far" },
      { label: "It looked double from the start", value: "always" },
    ],
  },
  {
    title: "Double vision",
    how: ["Look at an object across the room with both eyes open for a few seconds."],
    question: "Do you ever see things double with both eyes open?",
    options: [
      { label: "Never", value: "never" },
      { label: "Sometimes, when very tired", value: "tired" },
      { label: "Often or all the time", value: "often" },
      { label: "Yes, and it started recently", value: "new" },
    ],
  },
  {
    title: "Reading comfort",
    how: ["Think about reading or phone use for 15 minutes or more."],
    question: "Do you get tired eyes, headaches, or words that seem to move, blur or run together?",
    options: [{ label: "Rarely", value: "rarely" }, { label: "Sometimes", value: "sometimes" }, { label: "Often", value: "often" }],
  },
];

const NPC_LABEL: Record<string, string> = {
  near: "Closer than 6 cm",
  mid: "6–10 cm",
  far: "Further than 10 cm",
  always: "Double from the start",
};

export default function BinocularTest({ onComplete }: TestProps) {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const step = STEPS[i];

  const pick = (v: string) => {
    const a = [...answers, v];
    if (i + 1 < STEPS.length) {
      setAnswers(a);
      setI(i + 1);
      return;
    }
    const [dom, npc, diplopia, reading] = a;
    const rows: [string, string][] = [
      ["Dominant eye", dom === "unsure" ? "Not clear" : dom === "right" ? "Right" : "Left"],
      ["Near point of convergence", NPC_LABEL[npc]],
      ["Double vision", STEPS[2].options.find((o) => o.value === diplopia)!.label],
      ["Reading symptoms", STEPS[3].options.find((o) => o.value === reading)!.label],
    ];
    let r: TestResult;
    if (diplopia === "new") {
      r = { verdict: "New double vision needs prompt attention", tone: "see", rows, advice: ["See an eye doctor promptly. Get emergency care if it came on suddenly or with headache, weakness, numbness, slurred speech or a drooping eyelid."] };
    } else if (diplopia === "often" || npc === "always") {
      r = { verdict: "Your eyes may not be working together well", tone: "see", rows, advice: ["Book an eye exam and mention the double vision. An optometrist or ophthalmologist can check your eye alignment and convergence."] };
    } else if (npc === "far" || (npc === "mid" && reading === "often")) {
      r = { verdict: "Possible reduced convergence (eye teaming at close range)", tone: "check", rows, advice: [
        npc === "far" ? "A near point further than about 10 cm is a common finding in convergence insufficiency." : "Frequent reading symptoms together with a borderline near point are worth checking.",
        "An optometrist can test this properly; convergence insufficiency is usually treatable with vision therapy.",
      ] };
    } else {
      r = { verdict: "No signs of an eye-teaming problem on this screening", tone: "good", rows, advice: [reading === "often" ? "Frequent reading discomfort can have other causes, such as needing reading glasses — mention it at your next eye exam." : "Keep up regular eye exams."] };
    }
    onComplete(r);
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground text-center">Step {i + 1} of {STEPS.length}</p>
      <h4 className="font-semibold text-medical-dark">{step.title}</h4>
      <ol className="list-decimal pl-5 space-y-1 text-sm text-muted-foreground">
        {step.how.map((h) => <li key={h}>{h}</li>)}
      </ol>
      <p className="text-sm font-medium text-medical-dark">{step.question}</p>
      <Choice options={step.options} onPick={pick} />
    </div>
  );
}
