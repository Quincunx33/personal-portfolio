import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  Mail,
  MapPin,
  Menu,
  Send,
  HelpCircle,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { GitHubActivityMatrix } from "@/components/GitHubActivityMatrix";
import {
  ProjectDetail,
  ProjectInspectorModal,
  PROJECT_DETAILS_MAP,
} from "@/components/ProjectInspectorModal";
import { QuickContactModal } from "@/components/QuickContactModal";
import { SecurePortraitCanvas } from "@/components/SecurePortraitCanvas";
import { HangingPendantLamp } from "@/components/HangingPendantLamp";
import { ProjectBentoGrid } from "@/components/ProjectBentoGrid";
import { useDocumentSeo } from "@/hooks/useDocumentSeo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const heroTexture = "/assets/taaissu-hero-texture.jpg";
const atlasTexture = "/assets/taaissu-project-atlas.jpg";
const signalTexture = "/assets/taaissu-signal.jpg";
const logoMark = "/assets/taaissu-mark.png";

const projectImages = [atlasTexture, signalTexture, heroTexture];

interface GithubRepository {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  fork: boolean;
}

interface Project extends ProjectDetail {}

const fallbackProjects: Project[] = [
  {
    name: "PS2-WebXperience",
    displayName: "PS2 WebXperience",
    type: "Interactive experience",
    language: "TypeScript",
    description:
      "A nostalgic PlayStation 2-inspired browser interface simulation built with React, TypeScript, Vite, and Motion.",
    stat: "public repository",
    url: "https://github.com/Quincunx33/PS2-WebXperience",
    image: "/assets/taaissu-project-atlas.jpg",
    isFork: false,
  },
  {
    name: "ishkali-vnc",
    displayName: "ishkali VNC",
    type: "Systems experiment",
    language: "Unspecified",
    description:
      "Tasfia's Hacker Lab — pre-built Alpine 3.14 x86 rootfs for iSH (iOS), with 925+ commands, pentest tools, compilers, editors, and a VNC server.",
    stat: "public repository",
    url: "https://github.com/Quincunx33/ishkali-vnc",
    image: "/assets/taaissu-signal.jpg",
    isFork: false,
  },
  {
    name: "kali-minimal",
    displayName: "Kali Minimal",
    type: "Systems experiment",
    language: "Unspecified",
    description:
      "Ultra-minimal terminal-only Kali Linux ISOs for i386, ARM64, and x86_64 virtualization with QEMU and UTM SE support.",
    stat: "public repository",
    url: "https://github.com/Quincunx33/kali-minimal",
    image: "/assets/taaissu-hero-texture.jpg",
    isFork: false,
  },
  {
    name: "penbox",
    displayName: "Penbox",
    type: "Security tooling",
    language: "Python",
    description:
      "72-in-1 Python CLI penetration testing toolbox covering scanning, WPA2 handshake analysis, shellcode, hash cracking, OSINT, and more.",
    stat: "public repository",
    url: "https://github.com/Quincunx33/penbox",
    image: "/assets/taaissu-project-atlas.jpg",
    isFork: false,
  },
  {
    name: "mycat-companion",
    displayName: "MyCat Companion",
    type: "Desktop experiment",
    language: "Python",
    description:
      "A cross-platform desktop cat companion with pet care, Pomodoro focus sessions, sticky notes, sounds, smooth eye tracking, and dark skins.",
    stat: "public repository",
    url: "https://github.com/Quincunx33/mycat-companion",
    image: "/assets/taaissu-project-atlas.jpg",
    isFork: false,
  },
  {
    name: "Ai-jailbreak",
    displayName: "AI Jailbreak",
    type: "AI safety research",
    language: "Unspecified",
    description:
      "A collection of jailbreak prompts and exploit techniques for local and frontier AI models, described on GitHub as a red-teaming and AI safety research collection.",
    stat: "public repository",
    url: "https://github.com/Quincunx33/Ai-jailbreak",
    image: "/assets/taaissu-signal.jpg",
    isFork: false,
  },
  {
    name: "ipad-simulation",
    displayName: "iPad Simulation",
    type: "Interactive experience",
    language: "TypeScript",
    description:
      "Interactive iPad mini 5 and iPadOS 26-inspired browser simulator with responsive controls, app surfaces, and Liquid Glass-style icons.",
    stat: "public repository",
    url: "https://github.com/Quincunx33/ipad-simulation",
    image: "/assets/taaissu-hero-texture.jpg",
    isFork: false,
  },
  {
    name: "phishGard",
    displayName: "phishGard",
    type: "Security tooling",
    language: "TypeScript",
    description:
      "Defensive server-side phishing URL analysis with headless auditing and Gemini supplemental intelligence.",
    stat: "public repository",
    url: "https://github.com/Quincunx33/phishGard",
    image: "/assets/taaissu-project-atlas.jpg",
    isFork: false,
  },
  {
    name: "solar-sclipse",
    displayName: "Solar Sclipse",
    type: "Interactive experience",
    language: "TypeScript",
    description:
      "Interactive 3D total solar eclipse simulator with a historical replay archive.",
    stat: "public repository",
    url: "https://github.com/Quincunx33/solar-sclipse",
    image: "/assets/taaissu-project-atlas.jpg",
    isFork: false,
  },
  {
    name: "personal-portfolio",
    displayName: "Personal Portfolio",
    type: "Portfolio",
    language: "TypeScript",
    description:
      "Interactive React/Vite portfolio for Tasfiya Tabassum — useful experiments, security tooling, systems work, and the modern web.",
    stat: "public repository",
    url: "https://github.com/Quincunx33/personal-portfolio",
    image: "/assets/taaissu-signal.jpg",
    isFork: false,
  },
  {
    name: "cronjob",
    displayName: "Cronjob",
    type: "Automation tooling",
    language: "TypeScript",
    description:
      "A visual cron and HTTP ping dashboard for recurring schedules, next-run visibility, execution history, and deduplicated failure alerts.",
    stat: "public repository",
    url: "https://github.com/Quincunx33/cronjob",
    image: "/assets/taaissu-hero-texture.jpg",
    isFork: false,
  },
  {
    name: "naruto-sasuke",
    displayName: "Naruto / Sasuke",
    type: "Interactive experience",
    language: "HTML",
    description:
      "Naruto and Sasuke Hand Tracking Power Effects with MediaPipe, featuring dynamic visuals, immersive audio, and interactive UI/UX.",
    stat: "public repository",
    url: "https://github.com/Quincunx33/naruto-sasuke",
    image: "/assets/taaissu-project-atlas.jpg",
    isFork: false,
  },
  {
    name: "BananaOs-",
    displayName: "BananaOS",
    type: "Systems experiment",
    language: "JavaScript",
    description: "Public repository on GitHub; description not provided.",
    stat: "public repository",
    url: "https://github.com/Quincunx33/BananaOs-",
    image: "/assets/taaissu-signal.jpg",
    isFork: false,
  },
  {
    name: "WebOs",
    displayName: "WebOS",
    type: "Systems experiment",
    language: "JavaScript",
    description: "Lightweight webOs.",
    stat: "public repository",
    url: "https://github.com/Quincunx33/WebOs",
    image: "/assets/taaissu-hero-texture.jpg",
    isFork: false,
  },
];

const readableName = (name: string) =>
  name.replace(/[-_]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

const classifyRepository = (repo: GithubRepository): string => {
  const name = (repo.name || "").toLowerCase();
  const desc = (repo.description || "").toLowerCase();
  const text = `${name} ${desc}`;

  if (name.includes("portfolio") || desc.includes("portfolio")) return "Portfolio";
  if (/jailbreak|ai safety|red-team/.test(text)) return "AI safety research";
  if (
    /phish|stress|hacking|pentest|penetration|kali|security|wpa2|osint|shellcode|codeshield|bot-guard|onion/.test(
      text
    )
  )
    return "Security tooling";
  if (/cron|schedule|automation|http ping|downloader|bomber/.test(text)) return "Automation tooling";
  if (
    /browser|webassembly|wasm|web os|webos|ipad|playstation|ps2|simulator|simulation|hand tracking|game|fastroads/.test(
      text
    )
  )
    return "Interactive experience";
  return "Systems experiment";
};

const mapRepository = (repo: GithubRepository, index: number): Project => {
  const customDetail = PROJECT_DETAILS_MAP[repo.name];
  return {
    name: repo.name,
    displayName: customDetail?.displayName ?? readableName(repo.name),
    type: customDetail?.type ?? classifyRepository(repo),
    language: customDetail?.language ?? repo.language ?? "Unspecified",
    description:
      customDetail?.description ??
      repo.description ??
      "Public repository on GitHub; description not provided.",
    stat: repo.fork ? "public fork / reference" : "public repository",
    url: repo.html_url,
    image: customDetail?.image ?? projectImages[index % projectImages.length],
    isFork: repo.fork,
    architectureNotes: customDetail?.architectureNotes,
    highlights: customDetail?.highlights,
    techStack: customDetail?.techStack,
    solvedChallenges: customDetail?.solvedChallenges,
  };
};

const filters = [
  "All work",
  "Security tooling",
  "Systems experiment",
  "Interactive experience",
  "Automation tooling",
  "AI safety research",
  "Portfolio",
];

const FAQ_ITEMS = [
  {
    question: "Tui eto code kos theke copy maros, naki nijer theke baniye bokachoda haw?",
    answer:
      "Bokachoda naki re vai? Shob code GitHub-e open-source, tor baaper bank na! Ekta line code likhte giye matha nosto hoye jay, copy marle ekhon aiso keno? Nijer kaj kor giye!",
  },
  {
    question: "Why do you live in Khulna? Eto gorom-e matha ki nosto hoye geche?",
    answer:
      "Khulnars don't sweat, we compile. Gorom thakle matha thanda thake, tor moto faltu kothay dim bhaja jay na. Khulnar mishti kheye matha thanda rakh!",
  },
  {
    question: "Is PS2 WebXperience a real OS or pure bakchodi?",
    answer:
      "Pure 128-bit Emotion Engine bakchodi mishran! Tui ekbar browser-e giye sound ar motion dekh, tor PC hang na korle amar nam o bolbo na, sala!",
  },
  {
    question: "Can I ask for free code or free freelancing, bal?",
    answer:
      "Free code paabi tor baper dukan theke? GitHub profile link dewa ache, giye repo fork kore bose thak, matha khabi na amar!",
  },
  {
    question: "Why is this portfolio so dark and mysterious, sala?",
    answer:
      "White theme use korle ankh andho hoye jay, ar tor moto chor-chocchora ghumai porishkar aloy. Dark mode is supreme, sala!",
  },
];

const NAV_ITEMS = [
  { id: "work", label: "Selected work" },
  { id: "activity", label: "Activity" },
  { id: "about", label: "About" },
  { id: "faq", label: "FAQ" },
  { id: "connect", label: "Connect" },
];

export default function Home() {
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);
  const [syncState, setSyncState] = useState<"live" | "fallback">("fallback");
  const [filter, setFilter] = useState("All work");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  // Modals state
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [inspectingProject, setInspectingProject] = useState<ProjectDetail | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [lampIsOn, setLampIsOn] = useState(true);

  // Master-level dynamic SEO configuration
  const currentSeo = useMemo(() => {
    if (inspectingProject) {
      const enriched = {
        ...inspectingProject,
        ...PROJECT_DETAILS_MAP[inspectingProject.name],
      };
      const title = `${enriched.displayName || enriched.name} — Engineering Architecture | Tasfiya Tabassum (Quincunx33)`;
      const description = `${enriched.description} Authored by Tasfiya Tabassum (@Quincunx33) with ${enriched.language}.`;
      const canonical = `https://taissu.pages.dev/#${enriched.name}`;
      const ogImage = enriched.image.startsWith("http")
        ? enriched.image
        : `https://taissu.pages.dev${enriched.image}`;

      return {
        title,
        description,
        canonical,
        ogImage,
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "SoftwareSourceCode",
          "name": enriched.displayName || enriched.name,
          "description": enriched.description,
          "programmingLanguage": enriched.language,
          "codeRepository": enriched.url,
          "author": {
            "@type": "Person",
            "name": "Tasfiya Tabassum",
            "url": "https://taissu.pages.dev/"
          }
        }
      };
    }

    return {
      title: "taaissu (Quincunx33) — Systems Engineer & Security Researcher",
      description:
        "Engineering field notebook and portfolio of Tasfiya Tabassum (Quincunx33): Full-stack systems, offensive security tooling, Alpine Linux x86 rootfs, and modern web applications.",
      canonical: "https://taissu.pages.dev/",
      ogImage: "https://taissu.pages.dev/assets/taaissu-hero-texture.jpg",
    };
  }, [inspectingProject]);

  useDocumentSeo(currentSeo);

  // Scroll spy effect to highlight active section in navbar
  useEffect(() => {
    const sectionIds = ["about", "activity", "work", "faq", "connect"];

    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      // If close to bottom of document, activate connect
      const totalHeight = document.documentElement.scrollHeight;
      const windowHeight = window.innerHeight;
      if (scrollY + windowHeight >= totalHeight - 80) {
        setActiveSection("connect");
        return;
      }

      // If near top of page, clear active nav highlight
      if (scrollY < 260) {
        setActiveSection("");
        return;
      }

      const triggerPosition = 160;
      let currentSection = "";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerPosition && rect.bottom > triggerPosition) {
            currentSection = id;
            break;
          }
        }
      }

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const syncRepositories = async () => {
      try {
        const repositories: GithubRepository[] = [];
        for (let page = 1; page <= 10; page += 1) {
          const response = await fetch(
            `https://api.github.com/users/Quincunx33/repos?type=public&sort=updated&per_page=100&page=${page}`,
            {
              signal: controller.signal,
              headers: { Accept: "application/vnd.github+json" },
            }
          );
          if (!response.ok)
            throw new Error(`GitHub API responded with ${response.status}`);
          const pageRepositories = (await response.json()) as GithubRepository[];
          repositories.push(
            ...pageRepositories.filter(
              (repository) => !repository.name.startsWith(".")
            )
          );
          if (pageRepositories.length < 100) break;
        }
        if (repositories.length > 0) {
          setProjects(repositories.map(mapRepository));
          setSyncState("live");
        }
      } catch {
        if (!controller.signal.aborted) setSyncState("fallback");
      }
    };
    void syncRepositories();
    return () => controller.abort();
  }, []);

  const visibleProjects = useMemo(
    () =>
      filter === "All work"
        ? projects
        : projects.filter((project) => project.type === filter),
    [filter, projects]
  );

  const filterCounts = useMemo(() => {
    const counts: Record<string, number> = { "All work": projects.length };
    filters.forEach((f) => {
      if (f !== "All work") {
        counts[f] = projects.filter((p) => p.type === f).length;
      }
    });
    return counts;
  }, [projects]);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveSection("");
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      const topbarHeight = 78;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(id);
    }
  };

  const handleCopyEmail = async () => {
    const email = "liquiderror600@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      setEmailCopied(true);
      toast.success("Email copied to clipboard!", { description: email });
      setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      toast.error("Failed to copy email");
    }
  };

  return (
    <main className="site-shell">
      <div className="grain" aria-hidden="true" />

      {/* Top Header Navigation */}
      <header className={isScrolled ? "topbar scrolled" : "topbar"}>
        <button className="brand" onClick={() => scrollTo("top")} aria-label="taaissu homepage - back to top">
          <img
            src={logoMark}
            alt="taaissu monogram insignia logo"
            width={32}
            height={32}
            className="brand-mark"
            loading="eager"
            decoding="async"
          />
          <span>taaissu</span>
        </button>

        <nav
          className={menuOpen ? "nav-links nav-open" : "nav-links"}
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={activeSection === item.id ? "active" : ""}
              aria-current={activeSection === item.id ? "page" : undefined}
            >
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <button
          className="menu-button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className="flex items-center gap-3">
          <a
            className="top-github"
            href="https://github.com/Quincunx33"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Tasfiya Tabassum GitHub profile @Quincunx33"
          >
            <Github size={16} /> GitHub <ArrowUpRight size={14} />
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="top"
        className="hero relative overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(12,12,11,.92) 0%, rgba(12,12,11,.6) 44%, rgba(12,12,11,.15) 100%), url(${heroTexture})`,
        }}
      >
        {/* Interactive Hanging Laboratory Pendant Lamp */}
        <HangingPendantLamp
          onStateChange={({ isOn }) => setLampIsOn(isOn)}
        />
        {/* Subtle Ambient Warmth matching the lamp position */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-10"
          style={{
            opacity: lampIsOn ? 1 : 0,
            background:
              "radial-gradient(ellipse 60% 50% at 65% 45%, rgba(216, 137, 75, 0.08) 0%, rgba(216, 137, 75, 0.02) 50%, transparent 80%)",
          }}
        />
        <div className="hero-3d-scene" aria-hidden="true">
          <span className="hero-orb hero-orb-one" />
          <span className="hero-orb hero-orb-two" />
          <span className="hero-ring hero-ring-one" />
          <span className="hero-ring hero-ring-two" />
          <span className="hero-depth-grid" />
        </div>
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="signal-dot" /> Field notes / 2026
          </p>
          <h1>
            Useful experiments,<br />
            <em>shipped with intent.</em>
          </h1>
          <p className="hero-deck">
            I’m Tasfiya Tabassum (@Quincunx33) — a security researcher and systems developer from Khulna, Bangladesh,
            exploring the seam between low-level virtualization, security tooling, and the modern web.
          </p>
          <div className="hero-actions flex flex-wrap gap-4 items-center mt-8">
            <button className="signal-button" onClick={() => scrollTo("work")}>
              Trace the work <ArrowUpRight size={17} />
            </button>
          </div>
        </div>

        <div className="hero-portrait-wrap">
          <div className="portrait-lighting-halo" aria-hidden="true" />
          <div className="portrait-frame">
            <span className="portrait-light-accent portrait-light-tl" aria-hidden="true" />
            <span className="portrait-light-accent portrait-light-tr" aria-hidden="true" />
            <span className="portrait-light-accent portrait-light-bl" aria-hidden="true" />
            <span className="portrait-light-accent portrait-light-br" aria-hidden="true" />
            <div className="portrait-canvas-stage">
              <SecurePortraitCanvas className="h-full w-full object-cover" />
              <div className="portrait-lens-vignette" aria-hidden="true" />
            </div>
          </div>
          <div className="portrait-caption">
            <span>Tasfiya Tabassum</span>
          </div>
        </div>

        <div className="hero-index">
          <span>Scroll to inspect</span>
          <span className="index-line" />
          <span>00—{String(projects.length).padStart(2, "0")}</span>
        </div>
      </section>

      {/* Manifesto Band */}
      <section className="manifesto-band" id="about">
        <div className="section-kicker">
          <span>01</span>
          <span>About the maker</span>
        </div>
        <div className="manifesto-copy">
          <h2 className="large-statement">
            Systems should feel <em>useful</em> before they feel impressive.
          </h2>
          <p className="body-copy">
            My work moves across TypeScript, Python, real-time applications, browser APIs,
            userland x86 emulation, automation, and responsible security research. I like the
            part where a difficult idea becomes a tool someone can actually use.
          </p>
        </div>
        <div className="stats-strip">
          <div>
            <strong>{projects.length}</strong>
            <span>public repos</span>
          </div>
          <div>
            <strong>934+</strong>
            <span>contributions / year</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>open architecture</span>
          </div>
        </div>
      </section>

      {/* Live GitHub Telemetry & Heatmap Matrix */}
      <div id="activity">
        <GitHubActivityMatrix />
      </div>

      {/* Selected Work Section */}
      <section className="work-section" id="work">
        <div className="work-heading">
          <div className="section-kicker">
            <span>04</span>
            <span>Selected work</span>
          </div>
          <h2>
            From the<br />
            <em>workbench.</em>
          </h2>
          <p>
            Curated engineering artifacts across systems virtualization, defensive & offensive security tooling, and browser experiments.
          </p>
        </div>

        <ProjectBentoGrid
          projects={projects}
          filter={filter}
          setFilter={setFilter}
          filters={filters}
          filterCounts={filterCounts}
          onInspect={(project) => setInspectingProject(project)}
        />
      </section>

      {/* Frequently Asked Questions (FAQ) Section for Search Engine Authority & Rich Snippets */}
      <section className="faq-section" id="faq">
        <div className="faq-heading">
          <div className="section-kicker">
            <span>05</span>
            <span>Knowledge Base</span>
          </div>
          <div>
            <h2 className="large-statement">
              Frequently asked<br />
              <em>questions (Real bokchodi).</em>
            </h2>
            <p className="body-copy !mt-4">
              Synthesized field answers regarding systems architecture, open-source security toolchains, and collaborative engineering.
            </p>
          </div>
        </div>

        <div className="faq-grid">
          <Accordion type="single" collapsible className="w-full space-y-3">
            {FAQ_ITEMS.map((item, idx) => (
              <AccordionItem
                key={idx}
                value={`faq-${idx}`}
                className="border border-[#e8e1d5]/15 bg-[#161614]/80 px-5 py-2 transition-colors hover:border-[#d8894b]/40 rounded-none"
              >
                <AccordionTrigger className="text-sm font-mono text-[#e8e1d5] hover:text-[#d8894b] text-left hover:no-underline">
                  <div className="flex items-center gap-3">
                    <span className="text-[#d8894b] text-xs font-mono">0{idx + 1}</span>
                    <span>{item.question}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-xs leading-relaxed text-[#b5ada1] font-mono pt-3 pb-4 border-t border-[#e8e1d5]/10">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Connect Section */}
      <section className="connect-section" id="connect">
        <div className="section-kicker">
          <span>06</span>
          <span>Connect</span>
        </div>
        <div className="connect-layout">
          <h2>
            Let’s make<br />
            <em>something useful.</em>
          </h2>
          <div className="connect-copy">
            <p>
              For thoughtful collaborations, curious problems, or a good
              conversation about what browsers and low-level tools can become.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                className="signal-button"
                onClick={() => setIsContactOpen(true)}
              >
                Send Anonymous msg <Send size={15} />
              </button>

              <button
                onClick={handleCopyEmail}
                className="top-action-btn py-3 px-4 font-mono text-xs"
                title="Copy email to clipboard"
                aria-label="Copy email address liquiderror600@gmail.com"
              >
                {emailCopied ? (
                  <Check size={14} className="text-[#d8894b]" />
                ) : (
                  <Copy size={14} />
                )}
                <span>{emailCopied ? "Copied!" : "Copy Email"}</span>
              </button>
            </div>

            <div className="social-links mt-8" aria-label="Social media profiles">
              <a
                href="https://github.com/Quincunx33"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GitHub profile"
              >
                <svg className="social-brand-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.57 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.16a10.7 10.7 0 0 1 5.6 0c2.14-1.46 3.08-1.16 3.08-1.16.61 1.55.23 2.69.12 2.98.72.79 1.15 1.8 1.15 3.03 0 4.33-2.63 5.28-5.14 5.56.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z"/></svg>
                <span>GitHub</span> <ArrowUpRight size={14} />
              </a>
              <a
                href="https://discord.com/users/1573614735650193499"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Join Discord"
              >
                <svg className="social-brand-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.7 5.3a18 18 0 0 0-4.4-1.4l-.55 1.12a16.7 16.7 0 0 0-5.5 0L8.7 3.9a18 18 0 0 0-4.4 1.4C1.5 9.5.75 13.2 1.1 16.9a18 18 0 0 0 5.4 2.75l1.16-1.9-1.83-.9.44-.34c3.53 1.63 7.36 1.63 10.85 0l.45.34-1.84.9 1.16 1.9a18 18 0 0 0 5.4-2.75c.42-4.3-.72-7.96-3.6-11.6ZM8.8 14.8c-1.06 0-1.93-.97-1.93-2.16s.85-2.16 1.93-2.16 1.95.97 1.93 2.16c0 1.19-.85 2.16-1.93 2.16Zm6.4 0c-1.06 0-1.93-.97-1.93-2.16s.85-2.16 1.93-2.16 1.95.97 1.93 2.16c0 1.19-.85 2.16-1.93 2.16Z"/></svg>
                <span>Discord</span> <ArrowUpRight size={14} />
              </a>
              <a
                href="https://youtube.com/@taaissu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit YouTube channel"
              >
                <svg className="social-brand-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"/></svg>
                <span>YouTube</span> <ArrowUpRight size={14} />
              </a>
              <a
                href="https://www.reddit.com/u/taaissu/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Reddit profile"
              >
                <svg className="social-brand-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm5.5 8.2a1.4 1.4 0 0 1-2.4 1 5.8 5.8 0 0 0-6.2 0 1.4 1.4 0 1 1-1.1-.8 7.2 7.2 0 0 1 3.4-1.1l.7-3.2 3.3.7a1.2 1.2 0 1 1-.2 1.1l-2.3-.5-.4 1.9a7.2 7.2 0 0 1 3.4 1.1 1.4 1.4 0 0 1 1.8-.2ZM9 13.2a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm6 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm-6 3.1c1.7 1.3 4.3 1.3 6 0 .3-.2.7.2.4.5-1.9 1.7-4.9 1.7-6.8 0-.3-.3.1-.7.4-.5Z"/></svg>
                <span>Reddit</span> <ArrowUpRight size={14} />
              </a>
              <a
                href="https://x.com/taaissu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit X profile"
              >
                <svg className="social-brand-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.8 5.8 22H2.6l7.3-8.4L1.2 2h6.5l4.5 6.7L18.9 2Zm-1.1 18h1.7L6.7 3.9H4.9L17.8 20Z"/></svg>
                <span>X</span> <ArrowUpRight size={14} />
              </a>
              <a
                href="https://instagram.com/tasfiya__tabassum__"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Instagram profile"
              >
                <svg className="social-brand-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2.1A2.9 2.9 0 0 0 4.1 7v10A2.9 2.9 0 0 0 7 19.9h10a2.9 2.9 0 0 0 2.9-2.9V7A2.9 2.9 0 0 0 17 4.1H7Zm5 2.4a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Zm0 2.1a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8Zm5.8-3a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Z"/></svg>
                <span>Instagram</span> <ArrowUpRight size={14} />
              </a>
              <a
                href="https://facebook.com/taissuuu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Facebook profile"
              >
                <svg className="social-brand-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 22v-8.9h3l.45-3.5H13.5V7.4c0-1 .28-1.7 1.75-1.7h1.85V2.55A25 25 0 0 0 14.4 2c-2.7 0-4.55 1.65-4.55 4.7v2.9H6.8v3.5h3.05V22h3.65Z"/></svg>
                <span>Facebook</span> <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>

        <div className="location-note">
          <MapPin size={15} /> 22°48′N 89°32′E{" "}
          <span>—</span> Khulna, Bangladesh · available for high-impact engineering problems
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <span>© 2026 taaissu · Tasfiya Tabassum (@Quincunx33)</span>
        <div className="flex items-center gap-4">
          <span>
            Built from the public lab of{" "}
            <a href="https://github.com/Quincunx33" target="_blank" rel="noopener noreferrer">
              @Quincunx33
            </a>
          </span>
        </div>
        <button
          onClick={() => scrollTo("top")}
          className="hover:text-[#d8894b] transition-colors"
          aria-label="Scroll back to top of page"
        >
          ↑ back to top
        </button>
      </footer>

      {/* Mobile Floating Action Bar */}
      <div className="md:hidden fixed bottom-3 left-4 right-4 z-40 bg-[#161614]/95 backdrop-blur-md border border-[#d8894b]/35 shadow-xl shadow-black p-2 flex items-center justify-between gap-2">
        <button
          onClick={() => setIsContactOpen(true)}
          className="w-full py-2.5 px-3 bg-[#d8894b] text-[#111110] font-semibold text-[12px] font-mono flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
          aria-label="Open contact form"
        >
          <Mail size={14} />
          <span>Contact</span>
        </button>
      </div>

      {/* Interactive Modals */}
      <ProjectInspectorModal
        project={inspectingProject}
        onClose={() => setInspectingProject(null)}
      />

      <QuickContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </main>
  );
}
