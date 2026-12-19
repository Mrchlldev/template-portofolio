import { profile } from "@/lib/settings/profile";

/** Text drawn on the 3D lanyard ID card. */
export const idCard = {
  front: {
    eyebrow: "PORTFOLIO / ID",
    year: "2025",
    holderLabel: "CARD HOLDER",
    serial: "MF · 2025 · 001",
    status: "OPEN SOURCE",
    barcode: "MF 2025 001",
  },
  back: {
    title: "This card is yours.",
    lines: [
      "Free & open source portfolio.",
      "Edit lib/settings, make it your own.",
    ],
    note: `If found, write to ${profile.email}`,
    barcode: "0 1 2 3 4 5 6 7 8 9",
    footer: "DESIGNED IN JAKARTA",
  },
  fallback: {
    label: "ID / 2025",
  },
  /** {name} and {role} are replaced at runtime. */
  ariaTemplate: "3D ID card for {name}, {role}.",
};
