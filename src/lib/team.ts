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

// TODO: placeholder names — replace with the real names and roles.
export const team: TeamMember[] = [
  { src: photo(2), name: "Rosa Martinez", role: "Team Member", alt: "Horizon Gardens team member taking notes in the yard" },
  { src: photo(5), name: "Sarah Collins", role: "Team Member", alt: "Horizon Gardens team member in the nursery yard" },
  { src: photo(6), name: "Daniela Cruz", role: "Team Member", alt: "Horizon Gardens team member smiling in the yard" },
  { src: photo(15), name: "Kevin Tran", role: "Team Member", alt: "Horizon Gardens team member in a blue shirt and cap" },
  { src: photo(3), name: "Linda & Carlos", role: "Team Members", alt: "Two Horizon Gardens team members side by side" },
  { src: photo(14), name: "Ryan & Andre", role: "Team Members", alt: "Two Horizon Gardens team members in the yard" },
  { src: photo(4), name: "Ana, Claire & Beth", role: "Team Members", alt: "Three Horizon Gardens team members in the yard" },
];
