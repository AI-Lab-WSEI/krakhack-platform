export interface TeamProject {
  id: string;
  name: string;
  placement?: number; // 1, 2, etc. or undefined for participation
  placementLabel?: string; // "1. miejsce", "2. miejsce"
  specialMention?: string; // "Wyr\u00f3\u017cnienie specjalne" etc.
  challenge: 'geospatial' | 'process-automation';
  members: string[];
  university?: string;
  projectName?: string;
  shortDescription: string;
  fullDescription: string[];
  keyFeatures: string[];
  technologies?: string[];
  images: TeamImage[];
  presentationSlides?: string[]; // URLs to slide screenshots
  presentationFile?: string; // URL to PDF/PPTX
}

export interface TeamImage {
  url: string; // Cloudinary URL or placeholder
  alt: string;
  caption?: string;
}

// Sample data. Real teams, members and projects are stored in the production database
// (team_projects table) and are not part of this repository.
export const TEAMS: TeamProject[] = [
  {
    id: "team-alpha",
    name: "Team Alpha",
    placement: 1,
    placementLabel: "1. miejsce — Infrastructure",
    challenge: "geospatial",
    members: ["Participant A1", "Participant A2", "Participant A3"],
    projectName: "Sample project: bike-lane planning",
    shortDescription: "Sample entry: decision support for planning new bike lanes from open GIS data.",
    fullDescription: ["Sample description. Real team entries live in the production database, not in this repository."],
    keyFeatures: ["Hexagon grid over the city", "Clustering of candidate areas", "Shortest-path routing on the street graph"],
    technologies: ["Python", "GIS", "OpenStreetMap"],
    images: [],
  },
  {
    id: "team-beta",
    name: "Team Beta",
    placement: 2,
    placementLabel: "2. miejsce — Infrastructure",
    challenge: "geospatial",
    members: ["Participant B1", "Participant B2", "Participant B3"],
    projectName: "Sample project: traffic simulation",
    shortDescription: "Sample entry: agent-based simulation of cycling traffic.",
    fullDescription: ["Sample description. Real team entries live in the production database, not in this repository."],
    keyFeatures: ["Agent-based simulation", "Validation against counters", "Hourly capacity dashboard"],
    technologies: ["Python", "Java", "OpenStreetMap"],
    images: [],
  },
  {
    id: "team-gamma",
    name: "Team Gamma",
    placement: 1,
    placementLabel: "1. miejsce — Process Automation",
    specialMention: "Wyróżnienie specjalne — przykład",
    challenge: "process-automation",
    members: ["Participant C1", "Participant C2"],
    projectName: "Sample project: process mining copilot",
    shortDescription: "Sample entry: discovers process bottlenecks from event logs and suggests automations.",
    fullDescription: ["Sample description. Real team entries live in the production database, not in this repository."],
    keyFeatures: ["Process map from event logs", "Bottleneck detection", "Automation readiness score"],
    technologies: ["TypeScript", "React", "LLM"],
    images: [],
  },
];

export function getTeamBySlug(slug: string): TeamProject | undefined {
  return TEAMS.find((t) => t.id === slug);
}

export const WINNERS = TEAMS.filter((t) => t.placement !== undefined).sort((a, b) => (a.placement || 99) - (b.placement || 99));
export const SPECIAL_MENTIONS = TEAMS.filter((t) => t.specialMention !== undefined);
export const GEOSPATIAL_TEAMS = TEAMS.filter((t) => t.challenge === 'geospatial');
export const PROCESS_TEAMS = TEAMS.filter((t) => t.challenge === 'process-automation');
