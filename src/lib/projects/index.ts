export type ProjectStatus = "live" | "coming-soon" | "wip";
export type ProjectKind = "pitch" | "study";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  /** Optional card badge for the type of project. */
  kind?: ProjectKind;
  /**
   * Where the project lives when clicked.
   * - Internal routes: relative path, e.g. "/jobbybobby"
   * - External subdomains: full URL, e.g. "https://hellowhirled.utilityinfielder.com"
   * - null: not yet deployed, card is not clickable
   */
  href: string | null;
  /** true = opens in new tab (external subdomain), false = internal Next.js route */
  isExternal: boolean;
  tags: string[];
  /** Path to thumbnail image in /public, e.g. "/assets/images/projects/foo.png". null = show placeholder */
  image?: string | null;
  /** Optional focal point for cropped thumbnail artwork. */
  imagePosition?: string;
  /** true = show a "Beta" badge alongside the Live badge (live but unfinished) */
  isBeta?: boolean;
  /** true = show an "Alpha" badge alongside the status badge (early preview) */
  isAlpha?: boolean;
}

/**
 * Single source of truth for all projects on utilityinfielder.com.
 *
 * Two project types live here:
 *   1. Internal pages — housed in this repo under src/app/[slug]/
 *      href: "/slug", isExternal: false
 *
 *   2. Subdomain projects — separate repos, separate Vercel deployments
 *      href: "https://slug.utilityinfielder.com", isExternal: true
 *
 * To surface a new project: add an entry here. Set href to null until deployed.
 * When live, set the href and flip status to "live".
 */
export const projects: Project[] = [
  {
    id: "project-ocean",
    name: "Project Ocean",
    description:
      "A modular 3D character studio. Shape a character in Current, then build its wardrobe in River.",
    status: "live",
    href: "https://projectocean.utilityinfielder.com",
    isExternal: true,
    isAlpha: true,
    tags: ["tool", "3D", "characters"],
    image: "/assets/images/carousel/project-ocean-v6.webp",
  },
  {
    id: "gateaux",
    name: "Gateaux",
    description:
      "Cats, coffee, and cake. Run a magical bakery and learn simple phrases in French and Spanish.",
    status: "live",
    href: "/gateaux",
    isExternal: false,
    isBeta: true,
    tags: ["game", "art", "language"],
    image: "/assets/images/projects/gateaux.jpg",
  },
  {
    id: "vr-high-school",
    name: "VR High School",
    description:
      "A fantasy school game pitch where monster teachers guide students through puzzles, experiments, and creative projects.",
    status: "live",
    href: "https://vrhs.utilityinfielder.com",
    isExternal: true,
    tags: ["game pitch", "fantasy", "art"],
    image: "/assets/images/projects/vr-high-school-card.png",
    imagePosition: "center 35%",
  },
  {
    id: "snowy-shift",
    name: "Snowy Shift",
    description:
      "Defend Santa’s workshop from a snow monster horde in a 90-second solo arcade run.",
    status: "live",
    href: "https://snowyshift.utilityinfielder.com/play.html",
    isExternal: true,
    isAlpha: true,
    tags: ["game", "arcade", "3D"],
    image: "/assets/images/projects/snowy-shift-panorama.webp",
    imagePosition: "62% center",
  },
  {
    id: "ecorche-3d",
    name: "Écorché 3D",
    description:
      "An interactive anatomy atlas for exploring muscles, bones, and how the body moves.",
    status: "live",
    kind: "study",
    href: "https://ecorche3d.utilityinfielder.com/",
    isExternal: true,
    tags: ["tool", "3D", "anatomy"],
    image: "/assets/images/projects/ecorche-3d-arm-study.webp",
  },
  {
    id: "ultraviolet",
    name: "Ultraviolet",
    description:
      "Endless runner where a purple blob spreads color and joy through a grey city. ",
    status: "live",
    href: "https://ultraviolette.utilityinfielder.com/",
    isExternal: true,
    isBeta: true,
    tags: ["3D", "game", "Three.js"],
    image: "/assets/images/projects/ultraviolet.png",
  },
  {
    id: "imagefarm",
    name: "ImageFarm",
    description:
      "A private studio for repeatable generative art: style tracks, ComfyUI workflows, and layered PSD exports.",
    status: "live",
    href: "/imagefarm",
    isExternal: false,
    tags: ["tool", "AI", "art"],
    image: "/assets/images/projects/imagefarm.jpg",
  },
  {
    id: "pick-your-friends",
    name: "Pick Your Friends",
    description: "Arcade action to pick your friends’ noses.",
    status: "live",
    href: "https://run.world/spookyscribbles/pick-your-friends",
    isExternal: true,
    tags: ["game", "arcade"],
    image: "/assets/images/projects/pick-your-friends.jpg",
  },
  {
    id: "hello-whirled",
    name: "Hello Whirled",
    description:
      "A simple interactive 3D Planet Toy. Built with React, Vite, and TypeScript.",
    status: "live",
    href: "https://hellowhirled.utilityinfielder.com",
    isExternal: true,
    tags: ["3D", "game", "React", "TypeScript"],
    image: "/assets/images/projects/hellowhirled.png",
  },
  {
    id: "last-arcade",
    name: "Last Arcade",
    description:
      "You’re the night crew at the last functioning arcade during a monster apocalypse.",
    status: "coming-soon",
    href: "/last-arcade",
    isExternal: false,
    isAlpha: true,
    tags: ["game", "co-op", "concept"],
    image: "/assets/images/projects/last-arcade.jpg",
  },
  {
    id: "techno-bowl",
    name: "Techno Bowl",
    description:
      "A 2–4 player friend-slop sports gauntlet. Run, throw, survive, and dance.",
    status: "coming-soon",
    href: "/techno-bowl",
    isExternal: false,
    isAlpha: true,
    tags: ["game", "multiplayer", "concept"],
    image: "/assets/images/projects/techno-bowl.jpg",
  },
  {
    id: "stack-city",
    name: "Stack City",
    description:
      "A game pitch about managing a city budget and making tradeoffs to host the Games.",
    status: "coming-soon",
    kind: "pitch",
    href: "https://stackcity.utilityinfielder.com/",
    isExternal: true,
    tags: ["art direction", "financial literacy"],
    image: "/assets/images/projects/stack-city.jpg",
    imagePosition: "center 15%",
  },
  {
    id: "datelight",
    name: "DateLight",
    description:
      "Decide on a date location in under 60 seconds. AI-curated venue picks based on vibe and radius.",
    status: "live",
    href: "https://datelight.utilityinfielder.com",
    isExternal: true,
    tags: ["tool", "AI", "maps"],
    image: "/assets/images/projects/datelight.png",
  },
  // {
  //   id: "game-manager",
  //   name: "Game Manager",
  //   description:
  //     "Tracks the status and progress of every project on this site. Filter, search, and inspect milestones, dependencies, and build status.",
  //   status: "live",
  //   href: "/game-manager",
  //   isExternal: false,
  //   tags: ["tool", "dashboard"],
  // },
  {
    id: "bizzydad",
    name: "BizzyDad",
    description: "A life management app — balance work, family, and chaos.",
    status: "wip",
    href: null,
    isExternal: true,
    tags: ["game", "art"],
    image: "/assets/images/projects/bizzydad.png",
  },
  {
    id: "dirtbagz",
    name: "Dirtbagz",
    description: "A retro-futuristic robot card-collecting baseball game. Build a team of junkyard robots and play NES-style baseball.",
    status: "wip",
    href: null,
    isExternal: true,
    tags: ["game", "art", "cards"],
    image: "/assets/images/projects/dirtbagz.png",
  },
  {
    id: "roboruphio",
    name: "RoboRuphio",
    description: "A robot punk built with AI generation and traditional 3D modeling. Rigged, animated, and tested in character video clips.",
    status: "wip",
    href: null,
    isExternal: true,
    tags: ["character", "3D", "art"],
    image: "/assets/images/projects/roboruphio.jpg",
  },
  {
    id: "artartvibes",
    name: "artartvibes",
    description:
      "A mini-game for every major title in Art's career. One browser game per franchise.",
    status: "wip",
    href: null,
    isExternal: true,
    tags: ["mini-games", "art"],
    image: "/assets/images/projects/artartvibes.png",
  },
  {
    id: "sportsballfantasy",
    name: "Sportsball Fantasy",
    description:
      "Punk-magic fantasy sports dashboard for managing leagues and dominating the competition.",
    status: "wip",
    href: "https://sportsballfantasy.utilityinfielder.com",
    isAlpha: true,
    isExternal: true,
    tags: ["sports", "fantasy", "dashboard"],
    image: "/assets/images/projects/sportsballfantasy.png",
  },
];
