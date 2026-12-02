export type TeamMember = {
  /** Photo in /public/team (4:5 portrait, 1000×1250). */
  src: string;
  name: string;
  role: string;
  /** Short description of the photo for screen readers and search. */
  alt: string;
};

const photo = (n: number) => `/team/hg-${n}.webp`;

export const TEAM_PHOTO_WIDTH = 1000;
export const TEAM_PHOTO_HEIGHT = 1250;

export const groupPhoto = {
  src: photo(10),
  width: 2000,
  height: 1125,
  alt: "The Horizon Gardens team together in the nursery yard",
};

export const owners: TeamMember[] = [
  {
    src: photo(17),
    name: "Jason",
    role: "Owner",
    alt: "Jason, owner of Horizon Gardens, in the nursery yard",
  },
  {
    src: photo(7),
    name: "Liz",
    role: "Owner",
    alt: "Liz, owner of Horizon Gardens, in the nursery yard",
  },
];

export type CrewPhoto = { src: string; alt: string };

// The crew is shown as photos only, under the section header (no names).
export const team: CrewPhoto[] = [
  { src: photo(2), alt: "Horizon Gardens team member taking notes in the yard" },
  { src: photo(5), alt: "Horizon Gardens team member in the nursery yard" },
  { src: photo(6), alt: "Horizon Gardens team member smiling in the yard" },
  { src: photo(15), alt: "Horizon Gardens team member in a blue shirt and cap" },
  { src: photo(3), alt: "Two Horizon Gardens team members side by side" },
  { src: photo(14), alt: "Two Horizon Gardens team members in the yard" },
  { src: photo(4), alt: "Three Horizon Gardens team members in the yard" },
];
