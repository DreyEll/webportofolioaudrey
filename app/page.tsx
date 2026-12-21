"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Code2,
  GraduationCap,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Rabbit,
  X,
} from "lucide-react";
import Projects from "./Projects";
import { translations, type Language } from "./translations";

const GH = "https://github.com/DreyEll";
const LI = "https://www.linkedin.com/in/audrey-elizabeth-g-4a0a89311";
const EM = "elizabethaudrey2006@gmail.com";

const mascotFiles: Record<string, string> = {
  coding: "bunny-coding.png",
  stand: "bunny-idle.png",
  waving: "bunny-waving.png",
  thinking: "bunny-thinking.png",
  tablet: "bunny-reading.png",
  happy: "bunny-happy.png",
  laptop: "bunny-laptop.png",
  relax: "bunny-hugging.png",
  sitting: "bunny-sitting.png",
  cheering: "bunny-cheering.png",
  sleepy: "bunny-sleepy.png",
  coffee: "bunny-coffee.png",
};

const skillGroups = [
  ["languages", [["JavaScript", "javascript"], ["TypeScript", "typescript"], ["Python", "python"], ["Go", "go"]]],
  ["frontend", [["HTML", "html5"], ["CSS", "css3"], ["React", "react"], ["Next.js", "nextdotjs/white"], ["Tailwind CSS", "tailwindcss"]]],
  ["backend", [["Node.js", "nodedotjs"], ["GraphQL", "graphql"], ["gRPC", "grpc"], ["OpenAPI", "swagger"], ["RabbitMQ", "rabbitmq"], ["PostgreSQL", "postgresql"]]],
  ["tools", [["Git", "git"], ["GitHub", "github/white"], ["Docker", "docker"], ["VS Code", "visualstudiocode"]]],
] as const;

const T = ({
  first,
  second,
}: {
  first: string;
  second?: string;
}) => (
  <h2 className="flex items-center gap-3 text-3xl font-extrabold md:text-4xl">
    <Rabbit className="text-cy" size={26} />
    {first} {second && <span className="hl">{second}</span>}
  </h2>
);

const Rv = ({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.7, delay }}
  >
    {children}
  </motion.div>
);

const Mascot = ({
  name,
  alt,
  className = "",
  floating = false,
}: {
  name: string;
  alt: string;
  className?: string;
  floating?: boolean;
}) => (
  <img
    src={`/assets/mascot/${mascotFiles[name]}`}
    alt={alt}
    className={`fade ${floating ? "float" : ""} ${className}`}
  />
);

const simpleIcon = (name: string) => `https://cdn.simpleicons.org/${name}`;
const logoOverrides: Record<string, string> = {
  CSS: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  "VS Code": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
  "gRPC": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/grpc/grpc-plain.svg",
};

export default function Home() {
  const [language, setLanguage] = useState<Language>("id");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("beranda");
  const [assistantOpen, setAssistantOpen] = useState(true);
  const [showTop, setShowTop] = useState(false);
  const t = translations[language];
  const externalLink = { target: "_blank", rel: "noopener noreferrer" };
  const allSkills = skillGroups.flatMap(([group, entries]) =>
    entries.map(([name, icon]) => ({ group, name, icon })),
  );
  const visibleSkills = allSkills;
  const info = [
    [GraduationCap, t.education, t.university],
    [Code2, t.interests, t.interestsValue],
    [Rabbit, t.focus, t.focusValue],
  ] as const;
  const contacts = [
    [Mail, "Email", EM, `mailto:${EM}`],
    [Github, "GitHub", "github.com/DreyEll", GH],
    [Linkedin, "LinkedIn", "audrey-elizabeth-g-4a0a89311", LI],
    [MapPin, t.location, "Indonesia", ""],
    [MessageCircle, t.availability, t.availabilityValue, ""],
    [Code2, t.role, t.roleValue, ""],
  ] as const;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const sectionIds = [
      "beranda",
      "tentang",
      "keahlian",
      "proyek",
      "kontak",
    ];

    const updatePageState = () => {
      setShowTop(window.scrollY > 600);
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= 180) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updatePageState();
    window.addEventListener("scroll", updatePageState, { passive: true });
    return () => window.removeEventListener("scroll", updatePageState);
  }, []);

  useEffect(() => {
    if (!window.AudioContext) return;

    const audioContext = new window.AudioContext();
    const playClick = (event: MouseEvent) => {
      if (
        !(event.target instanceof Element) ||
        !event.target.closest('a, button, summary, input, select, [role="button"]')
      ) {
        return;
      }

      const playTone = () => {
        const now = audioContext.currentTime;
        const oscillator = audioContext.createOscillator();
        const volume = audioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(660, now);
        oscillator.frequency.exponentialRampToValueAtTime(440, now + 0.07);
        volume.gain.setValueAtTime(0.1, now);
        volume.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
        oscillator.connect(volume);
        volume.connect(audioContext.destination);
        oscillator.start(now);
        oscillator.stop(now + 0.075);
      };

      if (audioContext.state === "suspended") {
        void audioContext.resume().then(playTone, (error: unknown) => {
          console.error("Could not resume click sound", error);
        });
      } else {
        playTone();
      }
    };

    document.addEventListener("click", playClick);
    return () => {
      document.removeEventListener("click", playClick);
      void audioContext.close();
    };
  }, []);

  const assistantCopy = language === "id"
    ? {
        beranda: "Hai! Selamat datang di portfolio Audrey! Senang bisa bertemu kamu di sini.",
        tentang: "Yuk, kenalan lebih jauh dengan Audrey!",
        keahlian: "Ini beberapa teknologi yang sedang dan pernah dipelajari Audrey.",
        proyek: "Penasaran dengan project Audrey? Coba lihat hasil karyanya!",
        kontak: "Jangan ragu untuk menghubungi Audrey, ya!",
      }
    : {
        beranda: "Hi! Welcome to Audrey's portfolio!",
        tentang: "Come learn more about Audrey!",
        keahlian: "These are some technologies Audrey is learning and has used.",
        proyek: "Curious about Audrey's projects? Explore the work!",
        kontak: "Do not hesitate to reach out to Audrey!",
      };

  const assistantMessage = assistantCopy[activeSection as keyof typeof assistantCopy];
  const assistantPose =
    activeSection === "proyek" ? "coding" :
    activeSection === "tentang" ? "tablet" :
    activeSection === "keahlian" ? "thinking" :
    activeSection === "kontak" ? "relax" :
    "waving";

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-cy/10 bg-mid/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#beranda" className="flex items-center gap-2 text-lg font-bold">
            <img
              src="/assets/mascot/bunny-hugging.png"
              alt=""
              className="h-9 w-9 object-contain"
            />
            Audrey
            <Rabbit size={16} className="text-cy" />
          </a>
          <nav className="hidden gap-7 text-sm lg:flex">
            {t.nav.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className={`nav-link transition hover:text-aqua ${activeSection === id ? "active" : ""}`}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-4 lg:flex">
            <a {...externalLink} href={GH} aria-label="GitHub">
              <Github size={20} />
            </a>
            <a {...externalLink} href={LI} aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
            <a href="#kontak" className="btn btn-o !py-1.5 text-sm">
              {t.contactButton} <ArrowRight size={14} />
            </a>
            <button
              type="button"
              onClick={() => setLanguage(language === "id" ? "en" : "id")}
              aria-label={language === "id" ? "Switch language to English" : "Ganti bahasa ke Indonesia"}
              className="rounded-full border border-cy/30 px-3 py-1.5 text-xs font-bold text-aqua transition hover:bg-cy/10"
            >
              {language === "id" ? "EN" : "ID"}
            </button>
          </div>
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setLanguage(language === "id" ? "en" : "id")}
              aria-label={language === "id" ? "Switch language to English" : "Ganti bahasa ke Indonesia"}
              className="rounded-full border border-cy/30 px-3 py-1.5 text-xs font-bold text-aqua"
            >
              {language === "id" ? "EN" : "ID"}
            </button>
            <button
              type="button"
              aria-label={menuOpen ? t.closeMenu : t.openMenu}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="flex flex-col gap-3 bg-mid/95 px-5 pb-5 lg:hidden">
            {t.nav.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a href="#kontak" onClick={() => setMenuOpen(false)}>
              {t.contactButton}
            </a>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-6xl overflow-x-clip px-5">
        <section
          id="beranda"
          className="relative grid items-center gap-8 py-16 lg:grid-cols-2 lg:py-24"
        >
          <Rv>
            <span className="inline-flex items-center gap-2 rounded-full border border-cy/40 px-4 py-2 text-xs tracking-wider text-aqua">
              <Rabbit size={12} />
              {t.badge}
            </span>
            <h1 className="mt-6 text-5xl font-extrabold md:text-6xl">
              {t.heroTitle} <span className="hl">Audrey!</span>
            </h1>
            <p className="mt-3 text-2xl font-bold md:text-3xl">
              {t.heroSubtitle} <span className="hl">{t.heroEnding}</span>
            </p>
            <p className="mt-5 max-w-md text-bg">{t.heroDescription}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#proyek" className="btn btn-p">
                {t.exploreProjects} <ArrowRight size={16} />
              </a>
              <a href="#tentang" className="btn btn-o">
                {t.aboutButton} <ArrowDown size={16} />
              </a>
            </div>
            <div className="mt-6 flex gap-5 text-bg">
              <a {...externalLink} href={GH} aria-label="GitHub" className="hover:text-aqua">
                <Github />
              </a>
              <a {...externalLink} href={LI} aria-label="LinkedIn" className="hover:text-aqua">
                <Linkedin />
              </a>
              <a href={`mailto:${EM}`} aria-label="Email" className="hover:text-aqua">
                <Mail />
              </a>
            </div>
          </Rv>
          <Mascot name="waving" alt={t.mascotAlt} floating className="w-full max-w-lg justify-self-center" />
          <aside
            aria-hidden="true"
            className="pointer-events-none absolute left-[56%] top-[58%] z-10 hidden w-44 -translate-x-1/2 -translate-y-1/2 xl:block"
          >
            <div className="float">
              <div className="rounded-t-lg border border-cy/40 bg-[#07172de8] p-3 shadow-[0_0_28px_#00C8F033] backdrop-blur-md">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-300/80" />
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-200/80" />
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300/80" />
                  </div>
                  <span className="font-mono text-[9px] text-bg">audrey.dev</span>
                  <Code2 size={12} className="text-cy" />
                </div>
                <div className="space-y-1 font-mono text-[10px]">
                  <p>
                    <span className="text-violet-300">const</span>{" "}
                    <span className="text-aqua">ideas</span> ={" "}
                    <span className="text-emerald-300">&quot;code&quot;</span>;
                  </p>
                  <p>
                    <span className="text-violet-300">build</span>(
                    <span className="text-amber-200">future</span>);
                  </p>
                </div>
              </div>
              <div className="mx-auto h-2 w-[92%] rounded-b-md bg-gradient-to-r from-slate-400/20 via-slate-200/50 to-slate-400/20" />
              <div className="mx-auto h-1 w-8 rounded-b bg-cy/30" />
            </div>
          </aside>
        </section>

        <section
          id="tentang"
          className="grid items-center gap-8 py-16 lg:grid-cols-[1fr_1.4fr_1fr]"
        >
          <Mascot name="tablet" alt={t.mascotAlt} className="mx-auto w-full max-w-sm" />
          <Rv>
            <T first={t.nav[1][0]} />
            <p className="mt-1 text-cy">{t.aboutTagline}</p>
            <div className="mt-5 space-y-4 text-ice/90">
              {t.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Rv>
          <Rv delay={0.15} className="glass space-y-5 p-6">
            {info.map(([Icon, label, value]) => (
              <div key={label} className="flex gap-4">
                <Icon className="shrink-0 text-cy" size={26} />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-cy">
                    {label}
                  </p>
                  <p className="text-sm">{value}</p>
                </div>
              </div>
            ))}
          </Rv>
        </section>

        <section
          id="keahlian"
          className="grid items-center gap-8 py-16 lg:grid-cols-[1.5fr_1fr]"
        >
          <Rv>
            <T first={t.skillsFirst} second={t.skillsSecond} />
            <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-5">
              {visibleSkills.map(({ group, name, icon }) => {
                const [slug, color] = icon.split("/");
                return (
                  <div
                    key={name}
                    title={`${name} · ${t.skillGroups[group]}`}
                    className="group flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-cy/20 bg-dk/60 p-2 transition hover:-translate-y-1 hover:border-cy hover:shadow-[0_0_24px_#00C8F044]"
                  >
                    <img
                      loading="lazy"
                      alt={name}
                      src={
                        logoOverrides[name] ??
                        (color ? `${simpleIcon(slug)}/${color}` : simpleIcon(slug))
                      }
                      className="h-9 w-9"
                    />
                    <span className="text-center text-[11px] text-bg">{name}</span>
                  </div>
                );
              })}
            </div>
          </Rv>
          <Rv className="hidden lg:block">
            <Mascot name="stand" alt={t.mascotAlt} floating className="mx-auto w-72" />
          </Rv>
        </section>

        <section id="proyek" className="py-16">
          <Rv>
            <T first={t.projectsTitle} />
            <p className="mb-8 mt-2 text-bg">{t.projectsDescription}</p>
          </Rv>
          <Projects language={language} detailsLabel={t.showDetails} />
        </section>

        <section
          id="kontak"
          className="grid items-center gap-8 py-16 lg:grid-cols-[1.3fr_1fr] xl:gap-6"
        >
          <Rv>
            <h2 className="text-4xl font-extrabold md:text-5xl">
              {t.contactHeading}
              <br />
              <span className="hl">{t.contactSubheading}</span>
            </h2>
            <p className="mt-4 max-w-lg text-bg">{t.contactDescription}</p>
            <a href={`mailto:${EM}`} className="btn btn-p mt-6">
              {t.contactButton} <ArrowRight size={16} />
            </a>
            <div className="glass mt-8 grid gap-5 p-6 sm:grid-cols-2">
              {contacts.map(([Icon, label, value, href]) => {
                const content = (
                  <>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cy/30 bg-cy/10 text-cy">
                      <Icon size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-wider text-bg">
                        {label}
                      </span>
                      <span className="block break-words text-sm text-white">{value}</span>
                    </span>
                  </>
                );

                return href ? (
                  <a
                    key={label}
                    href={href}
                    {...(href.startsWith("http") ? externalLink : {})}
                    className="flex items-center gap-3 hover:[&_span]:text-aqua"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={label} className="flex items-center gap-3">
                    {content}
                  </div>
                );
              })}
            </div>
          </Rv>
          <div className="xl:-translate-x-16">
            <Mascot name="relax" alt={t.mascotAlt} floating className="mx-auto w-full max-w-md" />
          </div>
        </section>
      </main>

      <div className="bunny-assistant">
        {assistantOpen && (
          <div className="assistant-bubble" role="status" aria-live="polite">
            <button
              type="button"
              className="assistant-close"
              aria-label={language === "id" ? "Tutup pesan" : "Close message"}
              onClick={() => setAssistantOpen(false)}
            >
              <X size={14} />
            </button>
            {assistantMessage}
          </div>
        )}
        <button
          type="button"
          className="assistant-button"
          aria-label={assistantOpen
            ? language === "id" ? "Tutup maskot" : "Close mascot"
            : language === "id" ? "Buka maskot" : "Open mascot"}
          onClick={() => setAssistantOpen((open) => !open)}
        >
          <Mascot
            name={assistantPose}
            alt={t.mascotAlt}
            floating
            className="h-28 w-28 object-contain"
          />
        </button>
      </div>

      {showTop && (
        <button
          type="button"
          className="back-top"
          aria-label={language === "id" ? "Kembali ke atas" : "Back to top"}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp size={18} />
        </button>
      )}

      <footer className="mt-10 border-t border-cy/15 bg-deep/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm md:flex-row">
          <div className="flex items-center gap-3">
            <img
              src="/assets/mascot/bunny-hugging.png"
              alt=""
              className="h-10 w-10 object-contain"
            />
            <span className="font-semibold">Audrey Elizabeth Gracesia</span>
          </div>
          <p className="text-bg">
            {t.footer} <Rabbit size={12} className="inline text-cy" />
          </p>
          <div className="flex gap-5">
            <a {...externalLink} href={GH} aria-label="GitHub">
              <Github size={18} />
            </a>
            <a {...externalLink} href={LI} aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href={`mailto:${EM}`} aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
