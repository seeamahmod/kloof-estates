import type { PhotoName } from "./photos";

export type Patch = "atlantic" | "south" | "hout-bay" | "office";

export const patches: { id: Patch; label: string }[] = [
  { id: "atlantic", label: "Atlantic Seaboard" },
  { id: "south", label: "Constantia and Bishopscourt" },
  { id: "hout-bay", label: "Hout Bay and Llandudno" },
  { id: "office", label: "Rentals, buyers and developments" },
];

export type Agent = { slug: string; name: string; photo: PhotoName; patch: Patch; area: string; years: number; note: string };

export const team: Agent[] = [
  { slug: "sipho", name: "Sipho Dlamini", photo: "sipho", patch: "atlantic", area: "Atlantic Seaboard", years: 11, note: "Walks the Pipe Track most mornings and can tell you which side of any street loses its light first." },
  { slug: "helen", name: "Helen Marais", photo: "team-helen", patch: "atlantic", area: "Clifton", years: 15, note: "Started Kloof in 2011 from a spare room above Third Beach. Still counts the steps to every front door she sells." },
  { slug: "yusuf", name: "Yusuf Adams", photo: "team-yusuf", patch: "atlantic", area: "Camps Bay", years: 9, note: "Grew up two roads behind Victoria Road. Knows the garage ramps that defeat a normal car." },
  { slug: "zanele", name: "Zanele Khumalo", photo: "team-zanele", patch: "atlantic", area: "Bantry Bay", years: 6, note: "Trained as an architect. Reads the building plans before she reads the view." },
  { slug: "rohan", name: "Rohan Naidoo", photo: "team-rohan", patch: "atlantic", area: "Fresnaye", years: 8, note: "Keeps a list of every retaining wall in Fresnaye that has been rebuilt, and why." },
  { slug: "pieter", name: "Pieter van Wyk", photo: "team-pieter", patch: "south", area: "Constantia", years: 13, note: "Former farm manager. Asks about the borehole before he asks about the kitchen." },
  { slug: "nomsa", name: "Nomsa Petersen", photo: "team-nomsa", patch: "south", area: "Upper Constantia", years: 14, note: "Has sold some of the same homes twice, once to the parents and once to the children." },
  { slug: "carla", name: "Carla Jacobs", photo: "team-carla", patch: "south", area: "Bishopscourt", years: 5, note: "Does the school run herself, so her travel times come from a car and not from a map." },
  { slug: "duncan", name: "Duncan Reid", photo: "team-duncan", patch: "hout-bay", area: "Hout Bay", years: 10, note: "Paddles from the harbour at weekends. Will show you a house twice, once in still air and once in the south-easter." },
  { slug: "anke", name: "Anke Vermeulen", photo: "team-anke", patch: "hout-bay", area: "Llandudno", years: 7, note: "Specialises in homes that cannot be seen from the road, which in Llandudno is most of them." },
  { slug: "lindiwe", name: "Lindiwe Mbeki", photo: "team-lindiwe", patch: "office", area: "Rentals", years: 9, note: "Runs the letting desk. Phones previous landlords herself and always asks about the garden." },
  { slug: "themba", name: "Themba Sithole", photo: "team-themba", patch: "office", area: "Rental care", years: 4, note: "Has the plumber, the electrician and the roofer on speed dial, and knows which one answers on a Sunday." },
  { slug: "priya", name: "Priya Govender", photo: "team-priya", patch: "office", area: "Buyers from abroad", years: 8, note: "Works across time zones. Explains exchange control in one page, not twelve." },
  { slug: "mei", name: "Mei Lawrence", photo: "team-mei", patch: "office", area: "New developments", years: 6, note: "Reads the body corporate rules and the finishes schedule so that you know what the brochure leaves out." },
];

export const agentBySlug = (slug: string) => team.find((a) => a.slug === slug)!;
