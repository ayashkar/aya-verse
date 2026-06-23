// AYA VERSE — content model
// All textual + structural data for the experience lives here so it can be
// edited without touching 3D / UI code.

export type Vec3 = [number, number, number];

export interface InfoBlock {
  heading: string;
  /** Bullet points or short paragraphs. */
  items: string[];
}

export interface SubItem {
  title: string;
  subtitle?: string;
  description?: string;
  tags?: string[];
  blocks?: InfoBlock[];
}

export interface District {
  id: string;
  index: number;
  name: string;
  tagline: string;
  /** Long-form intro shown at the top of the district panel. */
  intro: string;
  /** Accent color for this district's structures + UI. */
  color: string;
  /** Ground position of the district on the island. */
  position: Vec3;
  /** Camera position when focused on this district. */
  camera: Vec3;
  /** Point the camera looks at when focused. */
  lookAt: Vec3;
  /** Cards/structures inside the district. */
  items: SubItem[];
}

export const PROFILE = {
  name: "AYA SHIPLI",
  roles: ["AR Developer", "Game Developer", "Software Engineer"],
  summary:
    "Aya Shipli is an AR Developer, Game Developer, and Software Engineer who builds immersive, high-performance experiences across mobile, real-time 3D, and enterprise platforms. With a strong mathematics foundation and a product mindset, she bridges creative vision and rigorous engineering.",
  location: "Available worldwide · Remote-friendly",
  contact: {
    email: "ayashipli@gmail.com",
    linkedin: "https://www.linkedin.com/",
    github: "https://github.com/",
    cv: "/aya-shipli-cv.pdf",
  },
};

// Hex layout radius for districts around the central tower.
const R = 30;
const ANGLES = [90, 150, 210, 270, 330, 30]; // degrees, even hex spread

function ring(angleDeg: number, radius = R): Vec3 {
  const a = (angleDeg * Math.PI) / 180;
  return [Math.cos(a) * radius, 0, Math.sin(a) * radius];
}

function camFor(pos: Vec3, height = 10, back = 16): Vec3 {
  const len = Math.hypot(pos[0], pos[2]) || 1;
  const nx = pos[0] / len;
  const nz = pos[2] / len;
  return [pos[0] + nx * back, height, pos[2] + nz * back];
}

const positions: Vec3[] = ANGLES.map((a) => ring(a));

export const DISTRICTS: District[] = [
  {
    id: "identity",
    index: 1,
    name: "Identity Hub",
    tagline: "Who is Aya Shipli",
    color: "#00B4D8",
    intro:
      "A large circular futuristic hall introducing Aya professionally. A holographic figure stands at the center, surrounded by four pillars representing the foundations of her craft.",
    position: positions[0],
    camera: camFor(positions[0]),
    lookAt: [positions[0][0], 6, positions[0][2]],
    items: [
      {
        title: "Game Development",
        subtitle: "Pillar 01",
        description:
          "Real-time gameplay systems, architecture, and polish across Unity and Unreal Engine.",
        blocks: [
          {
            heading: "Focus",
            items: [
              "Gameplay & systems programming",
              "Game architecture and tooling",
              "Performance & optimization",
            ],
          },
        ],
      },
      {
        title: "AR Development",
        subtitle: "Pillar 02",
        description:
          "Production augmented reality across education, marketing, museums, and navigation.",
        blocks: [
          {
            heading: "Focus",
            items: [
              "AR Foundation, ARCore, Vuforia",
              "Cloud Anchors & shared AR",
              "Image / object tracking",
            ],
          },
        ],
      },
      {
        title: "Software Engineering",
        subtitle: "Pillar 03",
        description:
          "Robust software practices — APIs, databases, architecture, and problem solving.",
        blocks: [
          {
            heading: "Focus",
            items: [
              "API & backend integration",
              "Databases & data modeling",
              "System architecture",
            ],
          },
        ],
      },
      {
        title: "Mathematics Background",
        subtitle: "Pillar 04",
        description:
          "A strong mathematical foundation underpinning graphics, simulation, and algorithms.",
        blocks: [
          {
            heading: "Professional Summary",
            items: [PROFILE.summary],
          },
          {
            heading: "Education",
            items: [
              "Mathematics background with applied focus on computation & graphics",
              "Continuous learning across real-time 3D and AR",
            ],
          },
          {
            heading: "Career Overview",
            items: [
              "Enterprise AR & mobility projects",
              "Game development across Unity & Unreal",
              "Software engineering for production systems",
            ],
          },
          {
            heading: "Areas of Expertise",
            items: [
              "Augmented Reality",
              "Real-time 3D & Game Development",
              "Mobile Development",
              "Software Architecture",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "skills",
    index: 2,
    name: "Skills District",
    tagline: "A city of technical capability",
    color: "#48CAE4",
    intro:
      "A small futuristic technology city where each building represents a domain of skill. Hover to glow, click to inspect the full stack.",
    position: positions[1],
    camera: camFor(positions[1]),
    lookAt: [positions[1][0], 6, positions[1][2]],
    items: [
      {
        title: "Unity Tower",
        subtitle: "Real-time & Mobile",
        tags: ["Unity", "C#", "Mobile", "AR Foundation", "Game Architecture"],
        blocks: [
          {
            heading: "Capabilities",
            items: [
              "Unity engine & C# gameplay programming",
              "Mobile development & deployment",
              "AR Foundation integration",
              "Scalable game architecture",
            ],
          },
        ],
      },
      {
        title: "Unreal Tower",
        subtitle: "High-fidelity & Multiplayer",
        tags: ["Unreal Engine", "Blueprints", "Multiplayer", "Optimization"],
        blocks: [
          {
            heading: "Capabilities",
            items: [
              "Unreal Engine development",
              "Blueprints visual scripting",
              "Multiplayer & networking",
              "Performance optimization",
            ],
          },
        ],
      },
      {
        title: "AR Center",
        subtitle: "Augmented Reality",
        tags: ["ARCore", "Vuforia", "Cloud Anchors", "Image Tracking", "Object Tracking"],
        blocks: [
          {
            heading: "Capabilities",
            items: [
              "AR Foundation & ARCore",
              "Vuforia marker & model tracking",
              "Cloud Anchors for shared AR",
              "Image & object tracking pipelines",
            ],
          },
        ],
      },
      {
        title: "AI Laboratory",
        subtitle: "Conversational & NPC AI",
        tags: ["Convai", "AI NPCs", "Voice Integration", "Conversational AI"],
        blocks: [
          {
            heading: "Capabilities",
            items: [
              "Convai integration",
              "AI NPC systems",
              "Voice integration",
              "Conversational AI design",
            ],
          },
        ],
      },
      {
        title: "Software Engineering Center",
        subtitle: "Foundations",
        tags: ["Git", "APIs", "Databases", "Architecture", "Problem Solving"],
        blocks: [
          {
            heading: "Capabilities",
            items: [
              "Version control with Git",
              "API design & integration",
              "Databases & data modeling",
              "Architecture & problem solving",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "fia",
    index: 3,
    name: "FIA Experience District",
    tagline: "Flagship enterprise projects",
    color: "#0096C7",
    intro:
      "The largest district — a premium futuristic business district of towers, each representing a major professional engagement. The camera enters each tower to reveal the work inside.",
    position: positions[2],
    camera: camFor(positions[2], 12, 20),
    lookAt: [positions[2][0], 7, positions[2][2]],
    items: [
      {
        title: "FIA Mobility Council",
        subtitle: "Enterprise mobility platform",
        blocks: [
          { heading: "Overview", items: ["Enterprise mobility initiative delivering interactive, data-driven experiences."] },
          { heading: "Responsibilities", items: ["Real-time 3D & AR features", "Cross-platform delivery", "Performance tuning"] },
          { heading: "Technologies", items: ["Unity", "C#", "AR Foundation", "REST APIs"] },
          { heading: "Challenges Solved", items: ["High-fidelity visuals at mobile frame budgets", "Reliable data sync"] },
          { heading: "Results", items: ["Shipped a polished, presentation-grade experience"] },
        ],
      },
      {
        title: "PMMF Project",
        subtitle: "Interactive platform",
        blocks: [
          { heading: "Overview", items: ["Interactive platform combining 3D visualization with structured data."] },
          { heading: "Responsibilities", items: ["Feature development", "Integration", "Optimization"] },
          { heading: "Technologies", items: ["Unity", "C#", "APIs"] },
          { heading: "Results", items: ["Delivered an engaging, stable product experience"] },
        ],
      },
      {
        title: "SAC Project",
        subtitle: "Specialized application",
        blocks: [
          { heading: "Overview", items: ["A specialized application focused on immersive interaction."] },
          { heading: "Responsibilities", items: ["End-to-end implementation", "Testing & polish"] },
          { heading: "Technologies", items: ["Unity", "C#", "AR"] },
          { heading: "Results", items: ["Met enterprise quality and delivery standards"] },
        ],
      },
      {
        title: "Other Enterprise Projects",
        subtitle: "Additional engagements",
        blocks: [
          { heading: "Overview", items: ["A portfolio of additional enterprise engagements across AR and real-time 3D."] },
          { heading: "Highlights", items: ["Reusable architecture", "Consistent performance", "Client-ready polish"] },
        ],
      },
    ],
  },
  {
    id: "ar",
    index: 4,
    name: "AR Innovation Center",
    tagline: "Augmented reality, applied",
    color: "#90E0EF",
    intro:
      "An advanced futuristic research facility — white metallic structures, glass walls, and holographic displays — showcasing AR expertise across domains.",
    position: positions[3],
    camera: camFor(positions[3]),
    lookAt: [positions[3][0], 6, positions[3][2]],
    items: [
      {
        title: "AR Education",
        description: "Immersive learning experiences that make complex topics tangible.",
        blocks: [
          { heading: "Technical", items: ["Marker & markerless tracking", "Interactive 3D content"] },
          { heading: "Business Impact", items: ["Higher engagement & retention in learning"] },
        ],
      },
      {
        title: "AR Museums",
        description: "Cultural and exhibition experiences augmented with rich 3D context.",
        blocks: [
          { heading: "Technical", items: ["Image tracking", "Spatial content placement"] },
          { heading: "Business Impact", items: ["Memorable visitor experiences"] },
        ],
      },
      {
        title: "AR Marketing",
        description: "Brand activations and product showcases in augmented reality.",
        blocks: [
          { heading: "Technical", items: ["Object tracking", "WebAR / app-based delivery"] },
          { heading: "Business Impact", items: ["Increased conversion & brand recall"] },
        ],
      },
      {
        title: "AR Navigation",
        description: "Indoor and contextual AR navigation experiences.",
        blocks: [
          { heading: "Technical", items: ["Anchoring & localization", "Path visualization"] },
          { heading: "Business Impact", items: ["Smoother wayfinding in complex spaces"] },
        ],
      },
      {
        title: "Cloud Anchors",
        description: "Persistent, location-aware AR content shared across devices.",
        blocks: [
          { heading: "Technical", items: ["Cloud Anchors", "Persistence & relocalization"] },
          { heading: "Business Impact", items: ["Shared, repeatable AR moments"] },
        ],
      },
      {
        title: "Shared AR Experiences",
        description: "Multi-user AR where people interact in the same augmented space.",
        blocks: [
          { heading: "Technical", items: ["Networking", "Synchronized state"] },
          { heading: "Business Impact", items: ["Collaborative, social experiences"] },
        ],
      },
    ],
  },
  {
    id: "universe",
    index: 5,
    name: "Project Universe",
    tagline: "Everything Aya has built",
    color: "#00B4D8",
    intro:
      "A massive exhibition hall of floating platforms suspended in space. Each platform is a project — approach to expand and preview.",
    position: positions[4],
    camera: camFor(positions[4], 11, 18),
    lookAt: [positions[4][0], 6, positions[4][2]],
    items: [
      {
        title: "AR Applications",
        description: "A collection of production and experimental AR apps.",
        tags: ["AR Foundation", "ARCore", "Vuforia"],
      },
      {
        title: "Mobile Applications",
        description: "Cross-platform mobile apps with polished UX.",
        tags: ["Unity", "C#", "Mobile"],
      },
      {
        title: "Unity Games",
        description: "Games and interactive experiences built in Unity.",
        tags: ["Unity", "C#", "Gameplay"],
      },
      {
        title: "Unreal Engine Projects",
        description: "High-fidelity real-time projects in Unreal.",
        tags: ["Unreal", "Blueprints"],
      },
      {
        title: "Experimental Concepts",
        description: "Prototypes exploring new interaction & rendering ideas.",
        tags: ["Prototype", "R&D"],
      },
      {
        title: "Research Projects",
        description: "Applied research bridging mathematics and real-time graphics.",
        tags: ["Research", "Graphics", "Math"],
      },
    ],
  },
  {
    id: "contact",
    index: 6,
    name: "Contact Tower",
    tagline: "Let's build something",
    color: "#90E0EF",
    intro:
      "The tallest structure in the world — a luxury futuristic tower. Inside, holographic floating cards connect you directly to Aya.",
    position: positions[5],
    camera: camFor(positions[5], 16, 18),
    lookAt: [positions[5][0], 10, positions[5][2]],
    items: [
      {
        title: "LinkedIn",
        subtitle: "Professional profile",
        description: PROFILE.contact.linkedin,
      },
      {
        title: "GitHub",
        subtitle: "Code & projects",
        description: PROFILE.contact.github,
      },
      {
        title: "Email",
        subtitle: "Direct contact",
        description: PROFILE.contact.email,
      },
      {
        title: "CV Download",
        subtitle: "Full curriculum vitae",
        description: PROFILE.contact.cv,
      },
    ],
  },
];

export interface LabPanel {
  heading: string;
  items: string[];
}

export const LIVE_LAB: { intro: string; panels: LabPanel[] } = {
  intro:
    "A futuristic command center showing Aya's active development status — a living signal of continuous growth.",
  panels: [
    { heading: "Latest Projects", items: ["Enterprise AR experiences", "Real-time 3D tooling"] },
    { heading: "Current Learning Focus", items: ["Advanced shaders", "Spatial computing"] },
    { heading: "Technology Roadmap", items: ["WebGPU experiments", "AI-driven NPC systems"] },
    { heading: "Recent Updates", items: ["Portfolio rebuilt as an interactive 3D world"] },
    { heading: "GitHub Activity", items: ["Active commits across AR & game prototypes"] },
    { heading: "Technical Experiments", items: ["Cloud Anchors at scale", "Conversational AI in games"] },
  ],
};

export const CENTRAL = {
  home: {
    camera: [0, 26, 64] as Vec3,
    lookAt: [0, 12, 0] as Vec3,
  },
};
