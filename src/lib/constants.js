// ─────────────────────────────────────────────────────────
// IAIF — Single source of truth for all website content
// All copy is verbatim from the organization document.
// ─────────────────────────────────────────────────────────

export const SITE = {
  name: "IAIF",
  fullName: "Industry-Academia Interaction Foundation",
  tagline: "Bridging Industry & Academia for an Atmanirbhar Bharat",
  heroSubline:
    "A collective of distinguished professionals volunteering expertise to build an industry-ready and nation-ready workforce.",
  editorialQuote:
    "While the world's leading economies thrive on a rigorous interaction between industrial capital and intellectual capital, this synergy is still evolving in Bharat. We are here to bridge that gap.",
  address: {
    line1: "House of Hiranandani Hebbal",
    line2: "Kodigehalli Main Road",
    line3: "Devinagar, Bengaluru - 560094",
  },
  social: {
    whatsapp: "#",
    instagram: "#",
    linkedin: "#",
    email: "contact@iaif.org",
  },
};

export const NAV_ITEMS = [
  {
    label: "About",
    href: "/about",
    description: "Our mission, values, and the people behind IAIF",
    children: [
      { label: "Mission & Vision", href: "/about#mission" },
      { label: "The IAIF Code", href: "/about#values" },
      { label: "Leadership", href: "/about#leadership" },
    ],
  },
  {
    label: "Programs",
    href: "/programs",
    description: "Bridging classroom learning with industry expectations",
    children: [
      { label: "Hackathons", href: "/programs#hackathons" },
      { label: "Project-Based Learning", href: "/programs#pbl" },
      { label: "Expert Lecture Series", href: "/programs#lectures" },
      { label: "All Programs", href: "/programs" },
    ],
  },
  {
    label: "Impact",
    href: "/impact",
    description: "Measurable outcomes and transparency in action",
    children: [
      { label: "Key Challenges", href: "/impact#challenges" },
      { label: "Execution Strategy", href: "/impact#strategy" },
      { label: "Transparency", href: "/impact#transparency" },
    ],
  },
  {
    label: "Get Involved",
    href: "/get-involved",
    description: "Join as a volunteer, partner, or student",
    children: [
      { label: "Volunteer Expert", href: "/get-involved#volunteer" },
      { label: "Partner Institution", href: "/get-involved#partner" },
      { label: "Student Registration", href: "/get-involved#student" },
    ],
  },
  {
    label: "Contact",
    href: "/contact",
    description: "Reach out to our Bengaluru team",
    children: [],
  },
];

export const MISSION = {
  statement:
    "To create a common platform where industry experts, faculty, and students converge to align expectations, foster industrial skills, and evolve academic standards.",
  subtext:
    "Create a healthy environment for the development of industrial skills and academic courses.",
};

export const VISION = {
  statement:
    "To facilitate the transformation of Bharat into an Atmanirbhar (Self-Sufficient) and Samartha (Capable) nation by empowering its greatest asset — the student.",
  subtext:
    "Fostering a culture of integrity, nationalism, and technical excellence, we aim to transform every student into a socially responsible, industry-ready leader.",
};

export const CORE_VALUES = [
  {
    title: "Volunteerism",
    description:
      "We are driven by a passion to serve and share our experiences, not by profit.",
    icon: "heart",
  },
  {
    title: "Integrity",
    description:
      "We instill high ethical standards and professional honesty in every student and young professional we mentor.",
    icon: "shield",
  },
  {
    title: "Nationalism",
    description:
      "Our goal is a self-sufficient Bharat that leads the global technological and social landscape. Every activity is viewed through the lens of how it contributes to Bharat's growth.",
    icon: "flag",
  },
  {
    title: "Excellence",
    description:
      "Leveraging our background and experiences to provide nothing but the best guidance to achieve industry-ready professional standards.",
    icon: "star",
  },
  {
    title: "Sustainable Development",
    description:
      "To promote and work towards SDGs for Bharat & the world — making industry, society, and human lives better for a better world.",
    icon: "leaf",
  },
];

export const PROGRAMS = [
  {
    id: "ideathons",
    title: "Ideathons",
    image: null,
    summary:
      "Rapid brainstorming sessions where students tackle pressing social and national challenges.",
    description:
      'Encouraging students to find innovative solutions to social and technical problems facing the "end-user" in Bharat\'s context. Fostering a culture of "Bharat-First" problem-solving.',
    category: "terracotta",
  },
  {
    id: "hackathons",
    title: "Hackathons",
    image: "/images/program-hackathon.png",
    summary:
      "Intensive coding and hardware sprints to build functional prototypes under expert mentorship.",
    description:
      "Our intensive and time-bound coding and hardware sprints challenge students to build functional prototypes under the mentorship of our experts. These events prioritize ethical design and data privacy, ensuring technology serves the common good.",
    category: "terracotta",
  },
  {
    id: "pbl",
    title: "Project-Based Learning",
    image: "/images/program-pbl.png",
    summary:
      "Real-world industry problems under joint mentorship of faculty and corporate leaders.",
    description:
      "Moving beyond the textbook, we help students work on real-world industry problems, acting as external guides for Masters and PhD scholars, and providing industry-relevant projects for undergraduates.",
    category: "sage",
  },
  {
    id: "lectures",
    title: "Expert Lecture Series",
    image: "/images/program-lecture.png",
    summary:
      "Industry stalwarts discussing emerging trends, corporate ethics, and professional integrity.",
    description:
      "Regular sessions featuring industry stalwarts who discuss emerging trends, corporate ethics, and the importance of integrity in professional life. Guest lectures focusing on emerging technologies and social sectors.",
    category: "sage",
  },
  {
    id: "curriculum",
    title: "Curriculum Alignment",
    image: null,
    summary:
      "Ensuring course content is functionally relevant to current job markets.",
    description:
      "We actively support academic boards by serving as industry representatives to ensure that course content is not just theoretical, but functionally relevant to current job markets.",
    category: "terracotta",
  },
  {
    id: "faculty",
    title: "Faculty Development",
    image: null,
    summary:
      "Continuous education workshops to keep faculty abreast of industrial processes.",
    description:
      "Continuous education workshops for faculty members to help them stay abreast of the latest industrial processes.",
    category: "sage",
  },
  {
    id: "ethics",
    title: "Nationalism & Ethics Workshops",
    image: null,
    summary:
      "Modules instilling a sense of duty toward the nation and ethical conduct.",
    description:
      "Our mentorship emphasizes ethical behaviour and corporate integrity as the foundation of a successful career. Integrated modules that instill a sense of duty toward the nation and a commitment to ethical conduct in the global marketplace.",
    category: "terracotta",
  },
  {
    id: "reading",
    title: "Culture of Reading",
    image: null,
    summary:
      "Collaborating with RBCL and Geeta-Press for book reading and self-study enablement.",
    description:
      "We collaborate with non-profit NGOs like Rashtriya Book Circulating Library (RBCL), Geeta-Press Gorakhpur, Swayam-NPTEL for promotion of books reading, self-study, and enablement on personality development, Indian civilization and culture.",
    category: "sage",
  },
  {
    id: "club",
    title: "IAIF Club",
    image: null,
    summary:
      "Campus and community clubs contributing towards Atmanirbhar & Shreshtha Bharat.",
    description:
      "Form IAIF clubs in university, institute, college, and school campuses & through community centers to help contribute towards Atmanirbhar & Shreshtha Bharat for Atmanirbharata.",
    category: "terracotta",
  },
];

export const STAKEHOLDERS = {
  students: {
    title: "For Students",
    subtitle: "Become industry-ready and nation-proud",
    benefits: [
      {
        title: "Industry Readiness",
        description:
          'Gain the specific technical and "soft" skills demanded by top-tier MNCs and government bodies.',
      },
      {
        title: "Ethical Foundation",
        description:
          "Develop a character-driven professional identity based on integrity and national pride.",
      },
      {
        title: "Career Guidance",
        description:
          'Direct access to mentors who have "been there and done that" in premier global roles.',
      },
      {
        title: "Portfolio Building",
        description:
          "Gain hands-on experience through real-world problem-statements, projects, and certifications.",
      },
    ],
  },
  institutions: {
    title: "For Academic Institutions",
    subtitle: "Elevate your institution into a hub for innovation",
    benefits: [
      {
        title: "Curriculum Alignment",
        description:
          "Support from industry veterans in formulating relevant program and course structures.",
      },
      {
        title: "Faculty Development",
        description:
          "Specialized workshops and training courses to bridge the knowledge-practice gap.",
      },
      {
        title: "Enhanced Employability",
        description:
          "Better placement trajectories for students through direct industry exposure.",
      },
      {
        title: "Research Opportunities",
        description:
          "Open doors for collaborative research and consultancy projects with corporate partners.",
      },
    ],
  },
  experts: {
    title: "For Industry Experts",
    subtitle: "Play a tangible role in building a Samartha Bharat",
    benefits: [
      {
        title: "Giving Back",
        description:
          "A platform to impart hard-earned knowledge and experience to the next generation.",
      },
      {
        title: "Fresh Perspectives",
        description:
          "Access to innovative perspectives of young minds and academic researchers.",
      },
      {
        title: "Nation Building",
        description:
          'Playing a tangible role in creating Atmanirbhar Bharat by shaping the next generation.',
      },
      {
        title: "Talent Discovery",
        description:
          "Identify and nurture high-potential talent long before the recruitment season.",
      },
    ],
  },
};

export const IMPACT_STATS = [
  { value: 9, suffix: "+", label: "Active Programs" },
  { value: 5, suffix: "", label: "Core Values" },
  { value: 3, suffix: "", label: "Stakeholder Groups" },
  { value: 100, suffix: "%", label: "Volunteer-Driven" },
];

export const CHALLENGES = [
  {
    challenge: "Mismatched Timelines",
    issue: "Academic inertia vs. Industry agility",
    solution:
      "Modular Micro-credentials: 4-week industry-led modules parallel to the degree.",
    outcome:
      'Rapid deployment of "Industry 4.0" skills without waiting for official curriculum changes.',
    kpi: "Number of industry modules launched; % student completion rate",
  },
  {
    challenge: "Learning Gap",
    issue: '"Marks" culture vs. "Skills" culture',
    solution:
      "Credit-Equivalence Frameworks: Map projects and hackathons to assessment or elective credits.",
    outcome:
      "Increased student motivation to focus on applied projects over rote memorization.",
    kpi: "% of colleges adopting credit mapping; Average project quality score",
  },
  {
    challenge: "Scalability",
    issue: "Resource constraints; Mentor fatigue",
    solution:
      "Train-the-Trainer / Faculty Development Programs: Industry experts train faculty to create a self-sustaining local loop.",
    outcome:
      "Exponential reach of industry knowledge to Tier 2/3 cities via local faculty.",
    kpi: "Ratio of students reached per mentor; Number of faculty certified",
  },
  {
    challenge: "Faculty Buy-In",
    issue: "Resistance to change; Heavy teaching workloads",
    solution:
      "Joint Recognition: Include faculty as Co-Mentors and provide professional appreciation certificates.",
    outcome:
      "Enhanced faculty motivation and alignment with modern industrial processes.",
    kpi: "Faculty satisfaction score; Number of joint publications",
  },
];

export const EXECUTION_STRATEGY = [
  {
    title: "Trust Building",
    description:
      "Start with low-friction guest lectures before moving to Board of Studies involvement to ensure long-term curriculum influence.",
  },
  {
    title: "Policy Integration",
    description:
      "Partner with autonomous colleges and universities to ensure industry activities carry formal academic weight.",
  },
  {
    title: "Hybrid Delivery",
    description:
      "Leverage digital platforms for global experts while maintaining high-impact, hands-on local workshops for skill-building.",
  },
  {
    title: "Nation Building",
    description:
      "Every activity is tied back to the vision of Samartha Bharat, ensuring students see their career as service to the nation.",
  },
];

export const JOIN_PATHS = [
  {
    id: "volunteer",
    title: "Join as a Volunteer Expert",
    description:
      "Are you a professional looking to render your knowledge, experience, and skills for the future generation and towards nation building?",
    cta: "Volunteer Now",
  },
  {
    id: "partner",
    title: "Partner as an Institution",
    description:
      "Want to bring IAIF's expertise to your campus and leverage it for the benefit of students, researchers, and faculty members?",
    cta: "Partner With Us",
  },
  {
    id: "student",
    title: "Student Registration",
    description:
      "Ready to become industry-ready and nation-proud, contributing your bit in the journey to Atmanirbhar & Shreshtha Bharat?",
    cta: "Register Now",
  },
];

export const CAROUSEL_ITEMS = [
  {
    tag: "Initiative",
    title: "Ideathons for Bharat",
    description:
      "Students brainstorm solutions to pressing social and national challenges with a Bharat-First approach.",
  },
  {
    tag: "Program",
    title: "IAIF Campus Clubs",
    description:
      "Establishing IAIF clubs across university campuses and community centers for grassroots impact.",
  },
  {
    tag: "Collaboration",
    title: "RBCL Partnership",
    description:
      "Promoting reading culture through collaboration with Rashtriya Book Circulating Library.",
  },
  {
    tag: "Workshop",
    title: "Faculty Development Programs",
    description:
      "Continuous education workshops keeping faculty abreast of the latest industrial processes.",
  },
  {
    tag: "Strategy",
    title: "Train-the-Trainer Model",
    description:
      "Industry experts training faculty to create self-sustaining knowledge loops reaching Tier 2/3 cities.",
  },
];

export const TESTIMONIAL = {
  quote:
    "IAIF gave me more than skills — it gave me a sense of purpose. Working on real industry problems under expert mentorship showed me how my career can contribute to building a stronger Bharat.",
  name: "IAIF Program Participant",
  context: "Undergraduate Student, Engineering",
  image: "/images/testimonial-portrait.png",
};
