// another helper for backend calls

import type { TeamMember } from "./components/types";

export const leadership: TeamMember[] = [
  {
    id: "ahmed-mohamed",
    name: "Ahmed Mohamed",
    initials: "AM",
    role: "President",
    department: "Leadership · University of Khartoum",
    bio: "Leads AWSSBG's vision, partnerships, and long-term direction - focused on making cloud skills accessible to every student.",
    portraitVariant: "navy",
    badgeLabel: "President",
    badgeIsLead: true,
    variant: "lead",
    socials: [
      { type: "linkedin", href: "#" },
      { type: "github", href: "#" },
      { type: "email", href: "#" },
    ],
  },
  {
    id: "sarah-ahmed",
    name: "Sarah Ahmed",
    initials: "SA",
    role: "Vice President",
    department: "Leadership · University of Khartoum",
    bio: "Coordinates the core team, drives internal programs, and keeps AWSSBG's projects and community initiatives moving forward.",
    portraitVariant: "plum",
    badgeLabel: "Vice President",
    badgeIsLead: true,
    variant: "lead",
    socials: [
      { type: "linkedin", href: "#" },
      { type: "github", href: "#" },
      { type: "email", href: "#" },
    ],
  },
];

export const technicalTeam: TeamMember[] = [
  {
    id: "alice-taha",
    name: "Alice Taha",
    initials: "AT",
    role: "Technical Lead",
    department: "Technical Team",
    bio: "Builds and maintains AWSSBG's web platforms and cloud infrastructure.",
    portraitVariant: "dusk",
    badgeLabel: "Tech Lead",
    skills: ["AWS", "Next.js", "Node.js"],
    socials: [
      { type: "linkedin", href: "#" },
      { type: "github", href: "#" },
    ],
  },
  {
    id: "lina-hassan",
    name: "Lina Hassan",
    initials: "LH",
    role: "Cloud Engineer",
    department: "Technical Team",
    bio: "Designs cloud architecture for community projects and runs AWS labs.",
    portraitVariant: "purple",
    badgeLabel: "Cloud",
    skills: ["AWS", "Python", "Linux"],
    socials: [
      { type: "linkedin", href: "#" },
      { type: "github", href: "#" },
    ],
  },
  {
    id: "omar-khalid",
    name: "Omar Khalid",
    initials: "OK",
    role: "Backend Developer",
    department: "Technical Team",
    bio: "Works on APIs, databases, and the server-side of community projects.",
    portraitVariant: "steel",
    badgeLabel: "Backend",
    skills: ["Node.js", "PostgreSQL", "Docker"],
    socials: [
      { type: "linkedin", href: "#" },
      { type: "github", href: "#" },
    ],
  },
  {
    id: "nadia-elamin",
    name: "Nadia Elamin",
    initials: "NE",
    role: "Frontend Developer",
    department: "Technical Team",
    bio: "Crafts interfaces for AWSSBG platforms and community-facing tools.",
    portraitVariant: "forest",
    badgeLabel: "Frontend",
    skills: ["React", "TypeScript", "Tailwind"],
    socials: [
      { type: "linkedin", href: "#" },
      { type: "github", href: "#" },
    ],
  },
];

export const communityTeam: TeamMember[] = [
  {
    id: "yusra-ibrahim",
    name: "Yusra Ibrahim",
    initials: "YI",
    role: "Community Coordinator",
    department: "Community & Operations",
    bio: "Welcomes new members and keeps the community connected and engaged.",
    portraitVariant: "slate",
    badgeLabel: "Community",
    socials: [
      { type: "linkedin", href: "#" },
      { type: "email", href: "#" },
    ],
  },
  {
    id: "hassan-ali",
    name: "Hassan Ali",
    initials: "HA",
    role: "Events Lead",
    department: "Community & Operations",
    bio: "Plans workshops, meetups, and technical events for the AWSSBG community.",
    portraitVariant: "plum",
    badgeLabel: "Events",
    socials: [{ type: "linkedin", href: "#" }],
  },
  {
    id: "reem-osman",
    name: "Reem Osman",
    initials: "RO",
    role: "Content & Media",
    department: "Community & Operations",
    bio: "Tells AWSSBG's story through articles, visuals, and social media.",
    portraitVariant: "navy",
    badgeLabel: "Media",
    socials: [{ type: "linkedin", href: "#" }],
  },
  {
    id: "mohamed-adam",
    name: "Mohamed Adam",
    initials: "MA",
    role: "Operations",
    department: "Community & Operations",
    bio: "Handles logistics, scheduling, and the operational side of AWSSBG.",
    portraitVariant: "dusk",
    badgeLabel: "Ops",
    socials: [
      { type: "linkedin", href: "#" },
      { type: "email", href: "#" },
    ],
  },
];


export const teamSections = [
  {
    sectionId: "leadership",
    ariaLabel: "leadership-heading",
    title: "Leadership",
    heading: "Guiding the community",
    description: "Shaping AWSSBG&apos;s direction and creating opportunities for students to learn, build, and grow.",
    members: leadership,
  },
  {
    sectionId: "technical",
    ariaLabel: "technical-heading",
    title: "Technical team",
    heading: "The builders",
    description: "The students behind AWSSBG&apos;s technical initiatives, platforms, workshops, and learning experiences.",
    members: technicalTeam,
  },
  {
    sectionId: "community-team",
    ariaLabel: "community-team-heading",
    title: "Community &amp; operations",
    heading: "Connecting &amp; organizing",
    description: "The people who run events, manage partnerships, and keep AWSSBG&apos;s community active and welcoming.",
    members: communityTeam,
  },
];