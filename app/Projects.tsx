"use client";

import { motion } from "framer-motion";
import {
  CakeSlice,
  ChevronDown,
  ExternalLink,
  FlaskConical,
  Github,
  GraduationCap,
  Heart,
  LockKeyhole,
  Music2,
  Network,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { translations, type Language } from "./translations";

type Project = {
  group: "academic" | "personal";
  title: Record<Language, string>;
  description: Record<Language, string>;
  details: Record<Language, string[]>;
  category: Record<Language, string>;
  tags: string[];
  href: string;
  demo?: string;
  isPrivate?: boolean;
  requiresPin?: boolean;
  icon: LucideIcon;
};

const projects: Project[] = [
  {
    group: "academic",
    title: {
      id: "API Gateway untuk Layanan Musik",
      en: "Music Services API Gateway",
    },
    description: {
      id: "Satu pintu masuk yang menghubungkan layanan GraphQL dan gRPC, dilengkapi pembatasan laju, pemeriksaan kondisi layanan, pemantauan, dan notifikasi asinkron.",
      en: "A single entry point connecting GraphQL and gRPC services, with rate limiting, health checks, monitoring, and asynchronous notifications.",
    },
    details: {
      id: [
        "POST /graphql meneruskan permintaan ke layanan GraphQL.",
        "GET /grpc/lagu/:id menghubungkan endpoint REST ke layanan gRPC.",
        "Mencakup pembatasan laju, pemeriksaan kondisi layanan, notifikasi RabbitMQ, dan pengujian otomatis.",
      ],
      en: [
        "POST /graphql forwards requests to the GraphQL service.",
        "GET /grpc/lagu/:id connects a REST endpoint to the gRPC service.",
        "Includes rate limiting, health checks, RabbitMQ notifications, and automated tests.",
      ],
    },
    category: { id: "Layanan Backend", en: "Backend Services" },
    tags: ["Node.js", "Go", "GraphQL", "gRPC", "RabbitMQ", "Docker"],
    href: "https://github.com/DreyEll/week11_praktikumwebservice_ApiGateaway",
    icon: Network,
  },
  {
    group: "personal",
    title: {
      id: "Kartu Ulang Tahun Digital Interaktif",
      en: "Interactive Digital Birthday Card",
    },
    description: {
      id: "Pengalaman ulang tahun digital berisi galeri kenangan, video, musik, dan permainan mencocokkan foto.",
      en: "A digital birthday experience featuring a memory gallery, video, music, and a photo-matching game.",
    },
    details: {
      id: [
        "Galeri foto kenangan dengan interaksi untuk melihat foto.",
        "Video khusus dengan musik latar.",
        "Permainan mencocokkan pasangan foto.",
        "Demo dan repositori saat ini dilindungi PIN / bersifat privat.",
      ],
      en: [
        "A memory photo gallery with interactive photo viewing.",
        "A special video with background music.",
        "A photo-pair matching game.",
        "The demo is PIN-protected and the repository is private.",
      ],
    },
    category: { id: "Web Interaktif", en: "Interactive Web" },
    tags: ["HTML", "CSS", "JavaScript"],
    href: "https://github.com/DreyEll/bday_boom",
    demo: "https://bdayboom.vercel.app",
    isPrivate: true,
    requiresPin: true,
    icon: CakeSlice,
  },
  {
    group: "academic",
    title: {
      id: "Pengujian Unit Aplikasi Absensi",
      en: "Attendance App Unit Tests",
    },
    description: {
      id: "Pengujian otomatis Python menggunakan pytest untuk memeriksa logika aplikasi absensi.",
      en: "Automated Python tests using pytest to verify attendance application logic.",
    },
    details: {
      id: [
        "Menguji perhitungan persentase kehadiran, termasuk nilai di luar batas.",
        "Memeriksa batas status kehadiran di sekitar ambang 75%.",
        "Menggunakan mock untuk menguji notifikasi dan pencatatan kehadiran.",
      ],
      en: [
        "Tests attendance percentage calculations, including out-of-range values.",
        "Checks attendance status boundaries around the 75% threshold.",
        "Uses a mock to test notifications and attendance recording.",
      ],
    },
    category: { id: "Pengujian Perangkat Lunak", en: "Software Testing" },
    tags: ["Python", "unittest", "Coverage"],
    href: "https://github.com/DreyEll/week9_unittestpy_softwaretesting",
    icon: FlaskConical,
  },
  {
    group: "academic",
    title: {
      id: "Music API: OpenAPI, GraphQL & gRPC",
      en: "Music API: OpenAPI, GraphQL & gRPC",
    },
    description: {
      id: "Layanan katalog lagu berbasis Go dengan API HTTP yang terdokumentasi melalui OpenAPI serta dukungan GraphQL dan gRPC.",
      en: "A Go-based music catalog service with an HTTP API documented using OpenAPI, plus GraphQL and gRPC support.",
    },
    details: {
      id: [
        "Menyediakan dokumentasi endpoint API menggunakan OpenAPI/Swagger.",
        "Menyertakan implementasi GraphQL dan server gRPC untuk layanan lagu.",
        "Menggunakan PostgreSQL untuk penyimpanan data.",
      ],
      en: [
        "Documents API endpoints using OpenAPI/Swagger.",
        "Includes GraphQL and gRPC implementations for the music service.",
        "Uses PostgreSQL for data storage.",
      ],
    },
    category: { id: "API & Integrasi", en: "API & Integrations" },
    tags: ["Go", "OpenAPI", "GraphQL", "gRPC", "PostgreSQL"],
    href: "https://github.com/DreyEll/03_openapi_audreyel",
    icon: Music2,
  },
];

export default function Projects({
  language,
  detailsLabel,
}: {
  language: Language;
  detailsLabel: string;
}) {
  const isIndonesian = language === "id";
  const t = translations[language];
  const groups = [
    { id: "academic", title: t.projectGroups.academic, Icon: GraduationCap },
    { id: "personal", title: t.projectGroups.personal, Icon: Heart },
  ] as const;

  return (
    <div className="space-y-10">
      {groups.map(({ id, title, Icon: GroupIcon }) => {
        const groupProjects = projects.filter((project) => project.group === id);

        return (
          <section key={id} aria-labelledby={`project-group-${id}`}>
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cy/25 bg-cy/10 text-cy">
                <GroupIcon size={20} />
              </span>
              <h3 id={`project-group-${id}`} className="text-2xl font-bold">
                {title}
              </h3>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {groupProjects.map((project, index) => {
                const Icon = project.icon;

                return (
                  <motion.article
                    key={project.href}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, delay: index * 0.07 }}
                    className="glass group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:border-cy/70 hover:shadow-[0_0_30px_#00C8F022]"
                  >
                    <div className="relative flex h-36 items-center justify-between overflow-hidden bg-gradient-to-br from-cy/20 via-dk/70 to-deep/90 px-6">
                      <div className="absolute -right-8 -top-16 h-48 w-48 rounded-full bg-cy/10 blur-2xl transition group-hover:bg-cy/20" />
                      <Icon className="relative text-aqua drop-shadow-[0_0_16px_#62E8FF88]" size={46} />
                      <span className="relative rounded-full border border-cy/30 bg-mid/60 px-3 py-1 text-xs text-aqua backdrop-blur">
                        {project.category[language]}
                      </span>
                      {project.isPrivate && (
                        <span className="absolute bottom-3 right-4 inline-flex items-center gap-1 rounded-full bg-mid/70 px-2.5 py-1 text-[11px] text-amber-200">
                          <LockKeyhole size={12} />
                          {isIndonesian ? "Repositori privat" : "Private repository"}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h4 className="text-xl font-bold">{project.title[language]}</h4>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-bg">
                        {project.description[language]}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-cy/25 px-2.5 py-1 text-xs text-aqua"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <details className="group/details mt-5 border-t border-cy/15 pt-4">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-aqua marker:hidden">
                          {detailsLabel}
                          <ChevronDown
                            size={16}
                            className="transition group-open/details:rotate-180"
                          />
                        </summary>
                        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ice/80">
                          {project.details[language].map((detail) => (
                            <li key={detail}>{detail}</li>
                          ))}
                        </ul>
                      </details>
                      <div className="mt-6 flex flex-wrap gap-4 border-t border-cy/15 pt-4 text-sm">
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-aqua hover:underline"
                        >
                          <Github size={16} />
                          {project.isPrivate
                            ? isIndonesian
                              ? "Lihat repo (privat)"
                              : "View repo (private)"
                            : isIndonesian
                              ? "Lihat repositori"
                              : "View repository"}
                          <ExternalLink size={13} />
                        </a>
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-aqua hover:underline"
                          >
                            <ExternalLink size={15} />
                            {project.requiresPin
                              ? isIndonesian
                                ? "Demo (memerlukan PIN)"
                                : "Demo (PIN required)"
                              : isIndonesian
                                ? "Buka demo"
                                : "Open demo"}
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
