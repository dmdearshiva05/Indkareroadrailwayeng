export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  category: string;
  image: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "morth-specifications-for-metal-beam-crash-barriers",
    title: "MoRTH Section 811 Specifications for Metal Beam Crash Barriers: The Complete Contractor Guide",
    excerpt: "An in-depth breakdown of steel raw material grades (Fe410), hot-dip zinc coating mass (550 g/m²), fastener requirements, and embedment depths for Indian highway packages.",
    readTime: "7 min read",
    date: "November 2026",
    category: "Highway Standards",
    image: "/images/blog/blog-1.webp",
  },
  {
    slug: "irc-guidelines-for-solar-road-studs-on-national-highways",
    title: "IRC:SP:84 Guidelines for Solar Road Studs on Expressways: Axle Loads & Optical Visibility",
    excerpt: "Understanding the technical requirements for raised pavement markers, including 30-tonne compressive resistance, IP68 vacuum potting, and fog penetration distances.",
    readTime: "6 min read",
    date: "October 2026",
    category: "Road Studs",
    image: "/images/blog/blog-2.webp",
  },
  {
    slug: "railway-level-crossing-safety-equipment-standards",
    title: "Railway Level Crossing Safety Equipment: RDSO Guidelines for 400mm Warning Blinkers",
    excerpt: "Best practices for deploying solar-powered active warning systems at manned and unmanned railway gates to prevent vehicular track collisions.",
    readTime: "5 min read",
    date: "September 2026",
    category: "Railway Safety",
    image: "/images/blog/blog-3.webp",
  },
  {
    slug: "choosing-between-w-beam-and-thrie-beam-barriers",
    title: "Choosing Between W-Beam and Thrie-Beam Crash Barriers: Containment Levels & Terrain Factors",
    excerpt: "Technical comparative evaluation of dual-corrugation vs triple-corrugation containment profiles for plain expressways, bridge piers, and mountain ghat curves.",
    readTime: "8 min read",
    date: "August 2026",
    category: "Crash Barriers",
    image: "/images/blog/blog-4.webp",
  },
];
