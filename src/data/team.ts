/** The leadership, in the order they are shown. Photos are square, 900 px. */
export interface TeamMember {
  name: string;
  role: string;
  photo: string;
}

export const RAJENDRA: TeamMember = { name: "Rajendra Shrestha", role: "CEO", photo: "/assets/team/rajendra-shrestha.webp" };
export const SARMILA: TeamMember = { name: "Sarmila Joshi Shrestha", role: "Founder", photo: "/assets/team/sarmila-joshi-shrestha.webp" };
export const ZOYACE: TeamMember = { name: "Zoyace Shrestha", role: "CTO", photo: "/assets/team/zoyace-shrestha.webp" };

export const TEAM: readonly TeamMember[] = [RAJENDRA, SARMILA, ZOYACE];
