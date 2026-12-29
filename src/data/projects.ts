import { Project } from "@/src/types";

export const allProjects: Project[] = [
  // ── WEB PROJECTS ──────────────────────────────────────────
  {
    id: "w1",
    slug: "klinik-rumah-swadaya",
    featured: true,
    category: "web",
    title: "Klinik Rumah Swadaya",
    role: "Frontend Developer",
    clientOrOrg: "Kementerian PUPR",
    year: "2025",
    summary:
      "Platform konsultasi & bantuan teknis gratis dari Kementerian PUPR untuk membantu masyarakat membangun rumah layak huni secara swadaya.",
    overview:
      "Klinik Rumah Swadaya is a public service portal where citizens can consult with technical experts about self-built housing. I worked on the frontend experience translating a dense information architecture into a clear, accessible, and responsive consultation flow.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    challenges: [
      "Information-dense government content had to stay readable across mobile and desktop.",
      "Consultation forms needed clear validation states and accessible feedback.",
      "Multiple content types (articles, FAQs, service requests) shared one visual system.",
    ],
    solution:
      "Built reusable section and form components on Next.js with TypeScript, established a consistent spacing and type scale, and used responsive layouts that progressively simplify navigation on smaller screens.",
    deliverables: [
      "Responsive landing & service pages",
      "Reusable UI component library",
      "Accessible consultation form flows",
    ],
    outcomes: [
      "Served as a reliable public-facing frontend for a national housing program",
      "Consistent cross-device experience with clear information hierarchy",
      "Faster content updates through modular sections",
    ],
    galleryImages: [
      { src: "/image/project/7.png", alt: "Klinik Rumah Swadaya homepage", aspect: "landscape", layout: "full" },
    ],
    liveUrl: "https://krs.perumahan.pu.go.id/",
    liveStatus: "live",
  },
  {
    id: "w2",
    slug: "pt-nusantech",
    featured: true,
    category: "web",
    title: "PT. Nusantech",
    role: "Frontend Developer",
    clientOrOrg: "PT. Solusi Teknologi Nusantara",
    year: "2025",
    summary:
      "Company profile & layanan IT untuk PT. Solusi Teknologi Nusantara, perusahaan penyedia riset teknologi yang berfokus pada transformasi digital.",
    overview:
      "A corporate profile site introducing Nusantech's IT research and digital transformation services. The design focuses on credibility, clear service discovery, and bilingual-friendly content structure.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    challenges: [
      "Presenting technical service offerings without overwhelming non-technical visitors.",
      "Keeping page performance strong while showcasing rich corporate content.",
      "Supporting a bilingual-ready content structure.",
    ],
    solution:
      "Structured services into scannable cards and clear sections, used static-generation-friendly Next.js patterns, and built a component system that scales as new services and case studies are added.",
    deliverables: [
      "Company profile & service pages",
      "Reusable corporate UI sections",
      "Responsive, SEO-friendly page structure",
    ],
    outcomes: [
      "Clearer presentation of IT research and transformation services",
      "Consistent corporate identity across desktop and mobile",
      "Maintainable frontend for ongoing content growth",
    ],
    galleryImages: [
      { src: "/image/project/nusantech.png", alt: "PT. Nusantech website homepage", aspect: "landscape", layout: "full" },
    ],
    liveUrl: "https://nusantech.com/en",
    liveStatus: "live",
  },
  {
    id: "w3",
    slug: "joint-crediting-mechanism",
    featured: true,
    category: "web",
    title: "Joint Crediting Mechanism (JCM)",
    role: "Frontend Developer",
    clientOrOrg: "Pemerintah Jepang × Kementerian ESDM/RI",
    year: "2025",
    summary:
      "Portal inisiatif Pemerintah Jepang untuk mendorong investasi proyek pembangunan rendah karbon di Indonesia.",
    overview:
      "The JCM portal is an official bilingual information hub for low-carbon development projects between Japan and Indonesia. My role focused on implementing the frontend from a shared repository with the wider engineering team.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    challenges: [
      "Large multi-page structure with bilateral policy documents and project listings.",
      "Consistent layout and navigation across many content templates.",
      "Working within a shared monorepo/frontend pipeline with a team.",
    ],
    solution:
      "Implemented page templates with reusable layout primitives, kept styling consistent through Tailwind tokens, and collaborated through a GitLab-based workflow with clear component boundaries.",
    deliverables: [
      "Static content pages & project listings",
      "Reusable layout and card components",
      "Bilingual-ready page templates",
    ],
    outcomes: [
      "Delivered a consistent public portal for a bilateral climate initiative",
      "Reusable components simplified adding new project entries",
      "Smooth collaboration within a multi-developer frontend repo",
    ],
    galleryImages: [
      { src: "/image/project/jcm.png", alt: "JCM portal homepage", aspect: "landscape", layout: "full" },
    ],
    repoUrl: "https://gitlab.com/nusantech/jcm/frontend-jcm",
    liveUrl: "https://jcm.ekon.go.id/id/",
    liveStatus: "live",
  },
  {
    id: "w4",
    slug: "we-run-the-city",
    featured: false,
    category: "web",
    title: "We Run The City",
    role: "Frontend Developer",
    clientOrOrg: "We Run The City Event",
    year: "2024",
    summary:
      "Landing page event half-marathon 21km. Tampilan yang energik dan responsif untuk menarik pendaftaran peserta lomba lari.",
    overview:
      "An energetic event landing page built to drive half-marathon registrations. The page uses bold typography, strong visual rhythm, and mobile-first sections optimized for quick scanning.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    challenges: [
      "Communicating race categories, schedules, and registration steps quickly.",
      "Delivering an energetic look without sacrificing loading performance.",
      "Keeping the layout legible on mobile where most registrations happen.",
    ],
    solution:
      "Designed a mobile-first landing structure with clear call-to-action blocks, lightweight visuals, and reusable event-info sections.",
    deliverables: [
      "Event landing page",
      "Registration CTA & info sections",
      "Responsive mobile layout",
    ],
    outcomes: [
      "Clear registration path for participants",
      "Strong visual identity for the race event",
      "Fast, responsive experience across devices",
    ],
    galleryImages: [
      { src: "/image/project/werunthecity.png", alt: "We Run The City landing page", aspect: "landscape", layout: "full" },
    ],
    liveUrl: "http://staging.werunthecity.id/",
    liveStatus: "archived",
  },
  {
    id: "w5",
    slug: "icasve-2025",
    featured: false,
    category: "web",
    title: "ICASVE 2025",
    role: "Full-stack Developer",
    clientOrOrg: "Universitas Brawijaya",
    year: "2025",
    summary:
      "Website konferensi internasional tentang AI dan inovasi kreatif yang memiliki admin dashboard yang dikerjakan dalam waktu kurang dari 5 jam.",
    overview:
      "ICASVE is an international conference site covering AI and creative innovation. Beyond the public pages, an admin dashboard was needed to manage conference content and it had to ship in under five hours.",
    techStack: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
    challenges: [
      "Extremely tight deadline: a working admin dashboard in under five hours.",
      "Managing conference data (sessions, announcements, registrations) from one place.",
      "Keeping the public site and dashboard visually aligned.",
    ],
    solution:
      "Scoped the admin dashboard around the highest-value CRUD flows, reused Laravel scaffolding and validation, and focused on a minimal, clean UI with Tailwind.",
    deliverables: [
      "Public conference website",
      "Admin dashboard for content management",
      "Database schema & CRUD flows",
    ],
    outcomes: [
      "Admin dashboard delivered in under five hours",
      "Conference content manageable without developer intervention",
      "Cohesive design between public pages and admin UI",
    ],
    galleryImages: [
      { src: "/image/project/icasve.png", alt: "ICASVE 2025 conference website", aspect: "landscape", layout: "full" },
    ],
    repoUrl: "https://github.com/AnasKhalif/ICASVE",
    liveUrl: "https://icasve.ub.ac.id/",
    liveStatus: "live",
  },
  {
    id: "w6",
    slug: "hmpsti-ub-kabinet-gema-nirvana",
    featured: false,
    category: "web",
    title: "HMPSTI UB Kabinet Gema Nirvana",
    role: "Full-stack Developer",
    clientOrOrg: "HMPSTI Universitas Brawijaya",
    year: "2024",
    summary:
      "Portal resmi Himpunan Mahasiswa Program Studi Teknologi Informasi UB. Menampilkan kegiatan, program kerja, dan informasi organisasi.",
    overview:
      "The official portal for HMPSTI UB the Information Technology student association at Universitas Brawijaya. The site centralizes organization profiles, work programs, events, and announcements.",
    techStack: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
    challenges: [
      "Organizing many organization pages (departments, programs, events) into a clear hierarchy.",
      "Making content easy to update between cabinet terms.",
      "Supporting drop-in content without breaking the visual system.",
    ],
    solution:
      "Modeled content around dynamic sections and reusable Blade components, with an admin flow for updating organization information each term.",
    deliverables: [
      "Organization profile & work program pages",
      "Event and announcement listings",
      "Admin content management",
    ],
    outcomes: [
      "One central hub for HMPSTI activity and information",
      "Streamlined internal content updates",
      "Consistent branding across organization pages",
    ],
    galleryImages: [
      { src: "/image/project/hmpsti.png", alt: "HMPSTI UB website", aspect: "landscape", layout: "full" },
    ],
    repoUrl: "https://github.com/Alfahreziii/HMPSTIUB",
    liveUrl: "https://www.hmpstiub.site/",
    liveStatus: "archived",
  },
  {
    id: "w7",
    slug: "samba-ti-ub-2025",
    featured: false,
    category: "web",
    title: "Samba TI UB 2025",
    role: "Full-stack Developer",
    clientOrOrg: "HMPSTI Universitas Brawijaya",
    year: "2025",
    summary:
      "Portal orientasi mahasiswa baru Teknologi Informasi UB. Sistem registrasi, jadwal kegiatan, dan informasi SAMBA TI.",
    overview:
      "SAMBA TI is the orientation program for new Information Technology students at UB. The portal handles registration, schedules, and activity information for incoming students.",
    techStack: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
    challenges: [
      "Managing a registration flow for a large batch of new students.",
      "Clear schedule and activity information for participants and committees.",
      "Reliable performance during peak registration periods.",
    ],
    solution:
      "Built registration and schedule modules in Laravel with server-side validation, structured the participant data in MySQL, and kept the interface simple for first-time users.",
    deliverables: [
      "Registration system",
      "Schedule & activity pages",
      "Participant data management",
    ],
    outcomes: [
      "Centralized orientation portal for new students",
      "Simplified registration and schedule lookup",
      "Reduced manual coordination for the committee",
    ],
    galleryImages: [
      { src: "/image/project/sambati.png", alt: "Samba TI UB 2025 portal", aspect: "landscape", layout: "full" },
    ],
    repoUrl: "https://github.com/xblbong/samba-ti",
    liveUrl: "https://hmpsti.my.id/login",
    liveStatus: "archived",
  },
  {
    id: "w8",
    slug: "pkkmb-yuwaraja-xvii-ub-2023",
    featured: false,
    category: "web",
    title: "PKKMB Yuwaraja XVII UB 2023",
    role: "Full-stack Developer",
    clientOrOrg: "Universitas Brawijaya",
    year: "2023",
    summary:
      "Platform digital PKKMB UB untuk 1,000+ mahasiswa baru. Mengelola registrasi, jadwal, dan informasi kegiatan orientasi kampus.",
    overview:
      "The digital platform for PKKMB Yuwaraja XVII, UB's campus orientation program, serving over 1,000 new students with registration, schedules, and event information.",
    techStack: ["Laravel Breeze", "Filament", "PHP", "MySQL", "Tailwind CSS"],
    challenges: [
      "Handling onboarding for 1,000+ new students within a short orientation window.",
      "Coordinating registration, groups, schedules, and updates.",
      "Giving the committee an efficient way to manage participant data.",
    ],
    solution:
      "Used Laravel with Filament to build a fast admin panel, modeled participant and schedule data cleanly, and kept the student-facing pages lightweight.",
    deliverables: [
      "Student registration & information portal",
      "Filament admin panel",
      "Schedule and group management",
    ],
    outcomes: [
      "Supported 1,000+ new students on a single platform",
      "Committee workflows moved from manual to digital",
      "Reliable access during the orientation week",
    ],
    galleryImages: [
      { src: "/image/project/yuwarajaxvii.png", alt: "PKKMB Yuwaraja XVII UB 2023 website", aspect: "landscape", layout: "full" },
    ],
    repoUrl: "https://github.com/3EZYY/yuwarajaxvii",
    liveUrl: "https://yuwaraja.my.id/",
    liveStatus: "archived",
  },
  {
    id: "w9",
    slug: "fakultas-vokasi-ub",
    featured: false,
    category: "web",
    title: "Fakultas Vokasi UB",
    role: "Web Developer",
    clientOrOrg: "Fakultas Vokasi Universitas Brawijaya",
    year: "2024",
    summary:
      "Website resmi Fakultas Vokasi Universitas Brawijaya. Menyediakan informasi program studi, fasilitas, berita, dan kegiatan fakultas.",
    overview:
      "Official website for the Faculty of Vocational Studies at Universitas Brawijaya, presenting study programs, facilities, news, and faculty activities on WordPress.",
    techStack: ["WordPress"],
    challenges: [
      "Large institutional content spread across programs, news, and facilities.",
      "Consistency of layout while using a CMS with many editors.",
      "Maintaining readability for diverse audiences.",
    ],
    solution:
      "Configured reusable WordPress templates and content structures, standardized page layouts, and tuned the theme for responsive presentation.",
    deliverables: [
      "Faculty profile & study program pages",
      "News and activity sections",
      "WordPress template configuration",
    ],
    outcomes: [
      "Unified official faculty website",
      "Editors can publish updates independently",
      "Consistent presentation of faculty information",
    ],
    galleryImages: [
      { src: "/image/project/vokasiub.png", alt: "Fakultas Vokasi UB website", aspect: "landscape", layout: "full" },
    ],
    liveUrl: "https://vokasi.ub.ac.id/",
    liveStatus: "live",
  },

  // ── DESIGN PROJECTS ──────────────────────────────────────
  {
    id: "d1",
    slug: "brand-identity-hmpsti-ub",
    featured: true,
    category: "design",
    title: "Brand Identity HMPSTI UB",
    role: "UI/UX Designer",
    clientOrOrg: "HMPSTI Universitas Brawijaya",
    year: "2023",
    summary:
      "Perancangan identitas visual lengkap untuk HMPSTI UB Kabinet Gema Nirvana 2023, meliputi logo, color palette, typography, dan panduan penggunaan aset.",
    overview:
      "A complete visual identity for HMPSTI UB's Gema Nirvana cabinet: logo system, color palette, typography scale, and application mockups covering digital and print touchpoints.",
    techStack: ["Figma", "Illustrator"],
    challenges: [
      "Creating a distinct identity that still feels native to the university ecosystem.",
      "Keeping the system flexible across social media, print, and merchandise.",
      "Documenting usage rules so the identity stays consistent across teams.",
    ],
    solution:
      "Developed a modular logo mark based on the HMPSTI monogram, paired it with a purple-led palette and clear type hierarchy, and documented usage in a lightweight brand guide.",
    deliverables: [
      "Primary and secondary logo marks",
      "Color palette & typography system",
      "Stationery, social, and merchandise mockups",
      "Brand usage guidelines",
    ],
    outcomes: [
      "Consistent visual identity across cabinet programs",
      "Ready-to-use templates for upcoming events",
      "Recognizable brand presence for HMPSTI UB",
    ],
    galleryImages: [
      { src: "/image/project/mockups/brand-identity-hmpsti-1.svg", alt: "HMPSTI brand identity board", aspect: "landscape", layout: "full" },
      { src: "/image/project/mockups/brand-identity-hmpsti-2.svg", alt: "HMPSTI brand applications mockup", aspect: "landscape", layout: "half" },
    ],
  },
  {
    id: "d2",
    slug: "uiux-samba-ti-portal",
    featured: true,
    category: "design",
    title: "UI/UX Design Samba TI Portal",
    role: "UI/UX Designer",
    clientOrOrg: "HMPSTI Universitas Brawijaya",
    year: "2024",
    summary:
      "Desain antarmuka portal orientasi mahasiswa baru dengan fokus pada kemudahan navigasi, user flow yang intuitif, dan visual yang sesuai identitas TI UB.",
    overview:
      "Interface and UX design for the Samba TI orientation portal focusing on an intuitive onboarding flow for new students and a reusable component system.",
    techStack: ["Figma", "Canva"],
    challenges: [
      "First-time users needed to register and find schedules with minimal guidance.",
      "Dense event information had to remain scannable on mobile.",
      "Design needed to align with the IT department's visual identity.",
    ],
    solution:
      "Mapped the primary user flow, designed clear registration and schedule screens, and built a small set of reusable cards, form states, and navigation patterns in Figma.",
    deliverables: [
      "User flow & wireframes",
      "High-fidelity screen designs",
      "Reusable component library",
    ],
    outcomes: [
      "Clearer onboarding path for new students",
      "Consistent UI language for the portal",
      "Developer-ready component specs",
    ],
    galleryImages: [
      { src: "/image/project/mockups/uiux-samba-portal-1.svg", alt: "Samba TI Portal UI/UX exploration", aspect: "landscape", layout: "full" },
      { src: "/image/project/mockups/uiux-samba-portal-2.svg", alt: "Samba TI Portal component system", aspect: "landscape", layout: "half" },
    ],
  },
  {
    id: "d3",
    slug: "social-media-kit-psik-ub",
    featured: false,
    category: "design",
    title: "Social Media Kit PSIK UB",
    role: "UI/UX Designer",
    clientOrOrg: "PSIK Universitas Brawijaya",
    year: "2024",
    summary:
      "Desain konten media sosial terpadu untuk PSIK Brawijaya University. Termasuk template post, story, dan banner event berkonsep modern dan profesional.",
    overview:
      "A cohesive social media kit for PSIK UB: feed templates, story layouts, and event banners designed to keep the organization's content consistent and easy to produce.",
    techStack: ["Canva", "Figma"],
    challenges: [
      "Creating templates that non-designers can reuse quickly.",
      "Keeping a consistent visual rhythm across feed, story, and banner formats.",
      "Balancing informative content with strong visual hierarchy.",
    ],
    solution:
      "Built a flexible template set with clear type zones, accent shapes, and photo placeholders, packaged with simple usage guidance.",
    deliverables: [
      "Feed & story templates",
      "Event banner set",
      "Content layout guidance",
    ],
    outcomes: [
      "Consistent branding across PSIK UB social channels",
      "Faster content production for the team",
      "Reusable templates for recurring campaigns",
    ],
    galleryImages: [
      { src: "/image/project/mockups/social-media-kit-psik-1.svg", alt: "PSIK UB social media kit preview", aspect: "landscape", layout: "full" },
      { src: "/image/project/mockups/social-media-kit-psik-2.svg", alt: "PSIK UB content series preview", aspect: "landscape", layout: "half" },
    ],
  },

  // ── PHOTOGRAPHY PROJECTS ──────────────────────────────────
  {
    id: "p1",
    slug: "hmpsti-event-photography",
    featured: true,
    category: "photography",
    title: "Event Photography HMPSTI UB",
    role: "Photographer & Editor",
    clientOrOrg: "HMPSTI Universitas Brawijaya",
    year: "2024",
    summary:
      "Dokumentasi fotografi kegiatan organisasi HMPSTI UB, mulai dari acara kampus hingga kegiatan internal dengan pendekatan candid dan color grading hangat.",
    overview:
      "Event documentation covering HMPSTI UB programs capturing candid moments, speakers, and audience energy, then delivering a consistent warm color grade.",
    techStack: ["Lightroom", "Photoshop"],
    challenges: [
      "Low-light indoor venues with mixed lighting temperatures.",
      "Capturing key moments without disrupting the event flow.",
      "Delivering a consistent look across large event sets.",
    ],
    solution:
      "Used a practical two-lens setup, prioritized composition and lighting awareness, and applied a consistent color-grade preset with local adjustments per photo.",
    deliverables: [
      "Event photo documentation",
      "Color-graded selects",
      "Ready-to-publish social crops",
    ],
    outcomes: [
      "Complete event documentation delivered on time",
      "Consistent visual tone across the organization's channels",
      "Photos reused for recaps and promotional posts",
    ],
    galleryImages: [
      { src: "/image/project/mockups/photography-hmpsti-1.svg", alt: "HMPSTI event photography preview", aspect: "landscape", layout: "full" },
      { src: "/image/project/mockups/photography-hmpsti-2.svg", alt: "HMPSTI photo editing color grade", aspect: "landscape", layout: "half" },
    ],
  },
  {
    id: "p2",
    slug: "malang-visual-diary",
    featured: true,
    category: "photography",
    title: "Malang Visual Diary",
    role: "Photographer",
    clientOrOrg: "Personal Project",
    year: "2025",
    summary:
      "Seri fotografi personal yang mendokumentasikan street life dan portrait di Malang dengan fokus pada komposisi, cahaya alami, dan momen sehari-hari.",
    overview:
      "A personal photography series exploring Malang's streets and portraits. The series is an exercise in composition, natural light, and quiet everyday stories.",
    techStack: ["Lightroom", "Natural Light"],
    challenges: [
      "Working with changing natural light throughout the day.",
      "Finding strong compositions in crowded, unpredictable street scenes.",
      "Editing a cohesive series rather than one-off photos.",
    ],
    solution:
      "Shot with a consistent focal length per outing, waited for directional light, and edited the series around a restrained purple-warm grade.",
    deliverables: [
      "Curated photo series",
      "Edited selects",
      "Composition & lighting studies",
    ],
    outcomes: [
      "Cohesive personal photography series",
      "Improved composition and lighting consistency",
      "Visual material for portfolio and social content",
    ],
    galleryImages: [
      { src: "/image/project/mockups/photography-malang-1.svg", alt: "Malang visual diary photography preview", aspect: "landscape", layout: "full" },
      { src: "/image/project/mockups/photography-malang-2.svg", alt: "Malang frame studies preview", aspect: "landscape", layout: "half" },
    ],
  },

  // ── VIDEO PROJECTS ────────────────────────────────────────
  {
    id: "v1",
    slug: "aftermovie-samba-ti-2025",
    featured: true,
    category: "video",
    title: "Aftermovie SAMBA TI 2025",
    role: "Video Editor",
    clientOrOrg: "HMPSTI Universitas Brawijaya",
    year: "2025",
    summary:
      "Video dokumentasi dan aftermovie acara orientasi mahasiswa baru Teknologi Informasi UB 2025. Dikerjakan dengan pemotongan cinematic dan color grading.",
    overview:
      "A cinematic aftermovie for SAMBA TI 2025, condensing the orientation program into a rhythmic highlight video with clean cuts, sound design, and color grading.",
    techStack: ["Filmora", "CapCut"],
    challenges: [
      "Selecting the strongest moments from a large volume of event footage.",
      "Matching visual pace to music and emotional beats.",
      "Maintaining a consistent grade across mixed camera footage.",
    ],
    solution:
      "Built a beat-driven structure, grouped clips by energy, and applied a consistent cinematic grade with controlled contrast and highlight roll-off.",
    deliverables: [
      "Aftermovie main cut",
      "Short social teaser cut",
      "Color-graded final export",
    ],
    outcomes: [
      "Highlight video used for event documentation and promotion",
      "Stronger engagement on the organization's social channels",
      "Reusable editing workflow for future events",
    ],
    galleryImages: [
      { src: "/image/project/mockups/aftermovie-samba-ti-1.svg", alt: "Aftermovie SAMBA TI 2025 edit preview", aspect: "landscape", layout: "full" },
      { src: "/image/project/mockups/aftermovie-samba-ti-2.svg", alt: "Aftermovie timeline breakdown preview", aspect: "landscape", layout: "half" },
    ],
  },
  {
    id: "v2",
    slug: "konten-video-psik-ub",
    featured: true,
    category: "video",
    title: "Konten Video PSIK UB",
    role: "Video Editor",
    clientOrOrg: "PSIK Universitas Brawijaya",
    year: "2024",
    summary:
      "Seri konten video edukasi dan promosi untuk PSIK Brawijaya University. Meliputi Reels, Short, dan video profile yang dioptimasi untuk media sosial.",
    overview:
      "A series of short-form educational and promotional videos for PSIK UB, optimized for Reels and Shorts with captions and quick visual hooks.",
    techStack: ["CapCut", "CCP"],
    challenges: [
      "Holding attention in the first three seconds on social feeds.",
      "Keeping captions and visuals legible on small screens.",
      "Producing a repeatable style for a multi-episode series.",
    ],
    solution:
      "Created a template-driven edit style: strong opening hooks, clean cuts, animated captions, and a consistent purple brand frame.",
    deliverables: [
      "Short-form video series",
      "Animated caption system",
      "Vertical social exports",
    ],
    outcomes: [
      "Consistent short-form content output for PSIK UB",
      "Improved readability and retention on mobile",
      "Faster episode editing through reusable templates",
    ],
    galleryImages: [
      { src: "/image/project/mockups/video-content-psik-1.svg", alt: "PSIK UB content series preview", aspect: "landscape", layout: "full" },
      { src: "/image/project/mockups/video-content-psik-2.svg", alt: "PSIK UB motion and captions preview", aspect: "landscape", layout: "half" },
    ],
  },
];

export const featuredProjects = allProjects.filter((p) => p.featured);

export const getProjectBySlug = (slug: string) =>
  allProjects.find((p) => p.slug === slug);

export const getAdjacentProjects = (slug: string) => {
  const index = allProjects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: undefined, next: undefined };
  const prev = allProjects[(index - 1 + allProjects.length) % allProjects.length];
  const next = allProjects[(index + 1) % allProjects.length];
  return { prev, next };
};
