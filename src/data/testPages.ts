// Per-route SEO + page content config for individual vision test pages.
// Each entry maps a route slug to its page title, meta, H1, intro copy and the
// VisionTestModal testType to launch.

export interface TestPageConfig {
  slug: string;            // route path without leading slash
  modalType: string;       // VisionTestModal testType key
  title: string;           // <title>
  metaDescription: string; // <meta name="description">
  h1: string;
  intro: string;           // visible intro paragraph
  longDescription: string; // SEO body copy
  features: string[];
  faqs?: Array<{ q: string; a: string }>;
  accent: "test-dmv" | "test-acuity" | "test-color" | "test-peripheral" | "test-prescription" | "test-near";
}

export const testPages: TestPageConfig[] = [
  {
    slug: "dmv-vision-test",
    modalType: "DMV Vision Test Online",
    title: "Free DMV Eye Test Online — Practice DMV Vision Test 2026",
    metaDescription:
      "Free DMV eye test online — practice the DMV vision screening for your driver's license. Simulate the DMV eye test machine at home. State requirements included.",
    h1: "Free DMV Vision Test Online",
    intro:
      "Practice the DMV eye test before your driver's license appointment. Free, no signup, simulates the DMV vision screening machine.",
    longDescription:
      "Our free DMV vision test online lets you practice the visual acuity screening required for a US driver's license. The test mirrors the DMV eye test machine used at most state DMV offices and helps you confirm you meet your state's minimum requirement (most states require 20/40 or better). Includes CDL vision test prep.",
    features: ["State Requirements", "CDL Prep", "Instant Results", "Snellen Chart"],
    accent: "test-dmv",
    faqs: [
      { q: "Is the online DMV eye test accepted at the DMV?", a: "No — official DMV vision tests must be taken in person at a DMV office or by a licensed eye care professional. This test is for practice and self-screening only." },
      { q: "What vision is required to pass the DMV test?", a: "Most US states require 20/40 visual acuity (with or without corrective lenses). Some states (Illinois, NY) accept 20/70 with restrictions." },
    ],
  },
  {
    slug: "2020-vision-test",
    modalType: "20/20 Vision Test Online",
    title: "20/20 Vision Test Online Free — Snellen Chart Eye Test",
    metaDescription:
      "Free 20/20 vision test online using a clinically-validated Snellen chart. Test your visual acuity from home in 5 minutes — no registration required.",
    h1: "20/20 Vision Test Online",
    intro:
      "Check whether you have 20/20 vision using our free Snellen chart eye test. Calibrated for screen testing, results in 5 minutes.",
    longDescription:
      "The 20/20 vision test (also called a visual acuity test) measures how clearly you can see at a distance. Our online Snellen chart uses standardized testing protocols and a calibrated digital display so you get an accurate reading from home.",
    features: ["Snellen Chart", "Distance Vision", "Visual Acuity", "Free"],
    accent: "test-acuity",
  },
  {
    slug: "color-vision-test",
    modalType: "Color Vision Test Online",
    title: "Color Vision Test Online — Free Ishihara Color Blindness Test",
    metaDescription:
      "Free Ishihara color vision test online. Detect protanopia, deuteranopia and tritanopia color blindness with 14 standardized plates. Clinical-grade screening.",
    h1: "Color Vision Test Online",
    intro:
      "Free Ishihara color blindness test online. 14 standardized plates detect red-green and blue-yellow color deficiencies in under 5 minutes.",
    longDescription:
      "Our online color vision test uses Ishihara plates — the clinical gold standard — to screen for the three main types of color blindness: protanopia, deuteranopia, and tritanopia. Useful for employment screening, military, aviation, and self-assessment.",
    features: ["Ishihara Test", "14 Plates", "Color Deficiency", "Clinical Grade"],
    accent: "test-color",
  },
  {
    slug: "peripheral-vision-test",
    modalType: "Peripheral Vision Test",
    title: "Peripheral Vision Test Online — Free Visual Field & Glaucoma Screening",
    metaDescription:
      "Free peripheral vision test online for glaucoma screening. Detect blind spots and assess your visual field range from home in 5 minutes.",
    h1: "Peripheral Vision Test Online",
    intro:
      "Free visual field test for glaucoma screening and peripheral vision assessment. Detects blind spots and side-vision loss.",
    longDescription:
      "A peripheral vision test (visual field test) checks your side vision and screens for glaucoma, retinal detachment, and other conditions that cause blind spots. Our test maps your field of view across 8 positions and reports your horizontal field range.",
    features: ["Glaucoma Screening", "Blind Spot Detection", "Field Mapping"],
    accent: "test-peripheral",
  },
  {
    slug: "prescription-vision-test",
    modalType: "Prescription Vision Test",
    title: "Online Vision Test for Glasses Prescription — Free Refraction Test",
    metaDescription:
      "Free online eye exam for glasses prescription estimation. Get preliminary measurements for nearsightedness, farsightedness, and astigmatism without a prior Rx.",
    h1: "Prescription Vision Test Online",
    intro:
      "Estimate your glasses prescription strength online. No previous prescription required — covers myopia, hyperopia and astigmatism.",
    longDescription:
      "Our prescription vision test simulates a professional refraction exam to estimate your eyeglass prescription. Useful for ordering replacement glasses online or knowing what to expect before an optometrist visit. Results should be confirmed by an eye care professional.",
    features: ["No Prior Rx", "Astigmatism Check", "Refraction"],
    accent: "test-prescription",
  },
  {
    slug: "near-vision-test",
    modalType: "Near Vision Test Online",
    title: "Reading Glasses Test Online — Free Near Vision (Jaeger) Test",
    metaDescription:
      "Free near vision test online using Jaeger chart. Test your reading vision and check for presbyopia. Free reading glasses test for adults 40+.",
    h1: "Near Vision & Reading Glasses Test",
    intro:
      "Free reading glasses test using the Jaeger near-vision chart. Screens for presbyopia and helps estimate reading-glass strength.",
    longDescription:
      "The near vision test (Jaeger chart) measures your ability to read at a normal reading distance of 14–16 inches. Adults over 40 commonly develop presbyopia and need reading glasses; this test helps you confirm whether you do.",
    features: ["Jaeger Chart", "Presbyopia", "Reading Glasses", "Age 40+"],
    accent: "test-near",
  },
  {
    slug: "binocular-vision-test",
    modalType: "20/20 Vision Test Online",
    title: "Binocular Vision Test Online — Free Eye Coordination Screening",
    metaDescription:
      "Free binocular vision test online. Check eye coordination, depth perception and stereo vision from home with our clinically-validated screening.",
    h1: "Binocular Vision Test Online",
    intro:
      "Free binocular vision test that checks how your two eyes work together. Screens for eye-coordination problems and depth perception issues.",
    longDescription:
      "Binocular vision testing assesses how your eyes work as a pair. Problems with binocular vision can cause double vision, eye strain, headaches and difficulty focusing. This screening checks fusion, alignment and depth perception.",
    features: ["Depth Perception", "Eye Coordination", "Fusion"],
    accent: "test-acuity",
  },
];
