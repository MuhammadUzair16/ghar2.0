export const SECTIONS = [
  { id: "features", label: "Features" },
  { id: "how", label: "How it works" },
  { id: "owners", label: "For owners" },
  { id: "faq", label: "FAQ" },
] as const;

export const SECTION_IDS = SECTIONS.map((s) => s.id);

export type Grade = "A+" | "A" | "B" | "C";

export interface Listing {
  id: string;
  name: string;
  sector: string;
  walk: string;
  grade: Grade;
  cost: number;
  wifi: number;
  free: number;
  img: string;
  pin: { x: number; y: number };
  route: string;
}

/** Illustrative sample data for the hero map. */
export const LISTINGS: Listing[] = [
  { id: "al-noor", name: "Al-Noor Girls Hostel", sector: "H-13", walk: "8 min to Gate 2", grade: "A", cost: 24500, wifi: 48, free: 3, img: "/img/building.jpg", pin: { x: 372, y: 96 }, route: "M372 96 H300 V128" },
  { id: "scholars", name: "Scholars Flat Share", sector: "G-13", walk: "12 min to Gate 3", grade: "A+", cost: 17200, wifi: 65, free: 2, img: "/img/study.jpg", pin: { x: 92, y: 300 }, route: "M92 300 V200 H230 V160" },
  { id: "margalla", name: "Margalla Residency", sector: "H-12", walk: "4 min to Gate 1", grade: "B", cost: 19800, wifi: 22, free: 1, img: "/img/room.jpg", pin: { x: 300, y: 300 }, route: "M300 300 V200 H260 V164" },
];

export const MARQUEE = [
  "H-12 periphery", "H-13", "G-13 / G-14", "G-11 / G-12", "Sangjani",
  "Field-verified listings", "Resident-only reviews", "True monthly cost", "Live bed vacancy", "Parent mode",
];

export const STATEMENT =
  "Old photos and hidden charges decide where thousands of NUST students live. We replace guesswork with verified facts.";

export const STEPS = [
  { k: "Search", t: "Search every place around NUST", d: "Map, filters or just ask in Roman Urdu. Only verified listings, ranked by grade." },
  { k: "Compare", t: "Compare on what actually matters", d: "Report Card, Wi-Fi in Mbps, power backup and the true monthly cost, side by side." },
  { k: "Visit", t: "Chat and visit with confidence", d: "Masked chat with the owner, talk to a current resident, book a visit slot." },
  { k: "Move in", t: "Reserve a bed, move in safely", d: "Refundable token held by HostelHub, released only after you move in." },
] as const;

export const FAQS = [
  ["How do you know reviews are real?", "Reviewers sign up with a NUST email and prove their stay through a booking, owner confirmation or rent receipt. Owners can reply, never delete."],
  ["What does “verified” mean?", "Our field team visits the property, checks the owner's CNIC, takes geo-tagged photos and runs a Wi-Fi speed test. Re-checked every six months."],
  ["Is my token money safe?", "The token is held by HostelHub, not the owner, until both sides confirm move-in. Cancel before the owner accepts and you get it all back."],
  ["Is listing free for owners?", "Yes, free at launch. Optional featured placement comes later."],
] as const;

export const rs = (n: number) => "Rs " + Math.round(n).toLocaleString("en-PK");
