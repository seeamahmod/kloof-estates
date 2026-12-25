import type { Shot } from "./listings";

/** Eight stills in four chapters. Together they run for 2 minutes and 14 seconds. */
export const SHOT_SECONDS = 16.75;

export const chapters: { title: string; shots: (Shot & { text: string })[] }[] = [
  {
    title: "The coast",
    shots: [
      { name: "journal-beach", alt: "Golden cliffs reflected in wet sand at low tide", text: "Ten minutes from the city, the road runs out of straight lines." },
      { name: "concrete-terrace", alt: "Concrete terrace on the edge of a cliff at sunset", text: "The house follows the cliff. Every main room looks at water." },
    ],
  },
  {
    title: "The living level",
    shots: [
      { name: "kitchen-concrete", alt: "Raw plaster kitchen with tall windows", text: "Raw plaster, warm timber and one long counter." },
      { name: "terrace-golden", alt: "Terrace with loungers and an olive tree in golden light", text: "The terrace gets the last sun of the day, winter included." },
    ],
  },
  {
    title: "The quiet rooms",
    shots: [
      { name: "bedroom-bath", alt: "Bedroom with a bath beside a glass wall", text: "Five bedrooms, set back from the sound of the swell." },
      { name: "bath-view", alt: "Bath in front of a wide window", text: "A bath with nobody opposite." },
    ],
  },
  {
    title: "After dark",
    shots: [
      { name: "pool-dusk", alt: "Pool facing the ocean under a violet sky", text: "At dusk the pool lights come on before the city does." },
      { name: "hero-night", alt: "Lit house and pool with Table Mountain behind", text: "Clifton, five bedrooms, reference KL 2041." },
    ],
  },
];

export const shots = chapters.flatMap((c, chapter) => c.shots.map((s) => ({ ...s, chapter })));
export const filmLength = shots.length * SHOT_SECONDS;
