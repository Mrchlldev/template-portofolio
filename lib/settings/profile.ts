/**
 * Who the portfolio belongs to.
 *
 * Everything here is safe to edit: the name, role, links and the portrait used
 * on the 3D ID card. Put your own photo in `public/` and point `photo` at it
 * (for example `/me.jpg`).
 */
export const profile = {
  name: "Marcellino Ferdian Abimanyu",
  firstName: "Marcellino",
  lastName: "Ferdian Abimanyu",
  shortName: "Marcel",
  initials: "MF",
  role: "Full-stack Engineer",
  tagline: "I build web products with a soft spot for 3D interfaces.",
  location: "Jakarta, Indonesia",
  timezone: "GMT+7",
  email: "hello@marcellino.dev",
  availability: "Open for freelance & full-time",
  /** Path inside `public/`. Replace with your own portrait. */
  photo: "/avatar.svg",
  photoAlt: "Portrait of Marcellino Ferdian Abimanyu",
} as const;
