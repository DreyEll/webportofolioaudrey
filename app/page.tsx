"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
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
    src={`/mascot/${name}.webp`}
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
    [Linkedin, "LinkedIn", "audrey-elizabeth-g", LI],
    [MapPin, t.location, "Indonesia", ""],
    [MessageCircle, t.availability, t.availabilityValue, ""],
    [Code2, t.role, t.roleValue, ""],
  ] as const;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-cy/10 bg-mid/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
          <a href="#beranda" className="flex items-center gap-2 text-lg font-bold">
            <img
              src="/mascot/stand.webp"
              alt=""
              className="h-9 w-9 rounded-full object-cover object-top"
            />
            Audrey
            <Rabbit size={16} className="text-cy" />
          </a>
          <nav className="hidden gap-7 text-sm lg:flex">
            {t.nav.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="transition hover:text-aqua first:text-cy"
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

      <main className="mx-auto max-w-7xl overflow-x-clip px-5">
        <section
          id="beranda"
          className="grid items-center gap-8 py-16 lg:grid-cols-2 lg:py-24"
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
          <Mascot name="coding" alt={t.mascotAlt} floating className="w-full max-w-2xl justify-self-center" />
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
            <T first={t.projectsFirst} second={t.projectsSecond} />
            <p className="mb-8 mt-2 text-bg">{t.projectsDescription}</p>
          </Rv>
          <Projects language={language} detailsLabel={t.showDetails} />
        </section>

        <section
          id="kontak"
          className="grid items-center gap-10 py-16 lg:grid-cols-[1.3fr_1fr]"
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
          <Mascot name="relax" alt={t.mascotAlt} floating className="mx-auto w-full max-w-md" />
        </section>
      </main>

      <footer className="mt-10 border-t border-cy/15 bg-deep/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm md:flex-row">
          <div className="flex items-center gap-3">
            <img
              src="/mascot/stand.webp"
              alt=""
              className="h-10 w-10 rounded-full object-cover object-top"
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
