/* eslint-disable no-unused-vars */
import {
  ArrowUpRight,
  Github,
  Globe2,
  Network,
} from "lucide-react";
import { motion } from "motion/react";
import melodisPreview from "../assets/image.png";

const projects = [
  {
    id: "docuflux",
    title: "DocuFlux",
    badge: "Featured",
    image: "/Ragss.png",
    imageAlt: "DocuFlux AI documentation workspace interface",
    liveUrl: "https://docuflux.vercel.app/",
    githubUrl: "https://github.com/Technoritesh152005/RAG",
    actionLabel: "Live demo",
    actionUrl: "https://docuflux.vercel.app/",
    isExternalAction: true,
    description:
      "DocuFlux indexes documentation websites, PDFs, and YouTube videos into isolated workspaces, then answers questions using hybrid retrieval and citations from those sources. It is intended to make large or distributed documentation sets easier to query without losing the link back to the material behind an answer.",
    stack: [
      "Fastify",
      "PostgreSQL",
      "Prisma",
      "Pinecone",
      "Redis",
      "BullMQ",
      "Hugging Face",
      "Groq",
    ],
  },
  {
    id: "melodis",
    title: "Melodis",
    badge: "Featured",
    image: melodisPreview,
    imageAlt: "Melodis dating platform interface",
    liveUrl: "https://melodis.in",
    githubUrl: "https://github.com/Technoritesh152005/Dating_Web_App",
    actionLabel: "Expand details",
    actionUrl: "/projects/melodis_detail",
    isExternalAction: false,
    description:
      "AI-assisted dating platform for verified profiles, compatibility discovery, safer matching, and realtime connection.",
    stack: ["Next.js", "JavaScript", "Fastify", "PostgreSQL", "Redis", "Socket.IO"],
  },
  {
    id: "llm-gateway",
    title: "TheLlmGateway",
    badge: "In Progress",
    liveUrl: "https://github.com/Technoritesh152005/TheLlmGateway",
    githubUrl: "https://github.com/Technoritesh152005/TheLlmGateway",
    actionLabel: "View source",
    actionUrl: "https://github.com/Technoritesh152005/TheLlmGateway",
    isExternalAction: true,
    description:
      "Multi-tenant LLM gateway providing a unified API across OpenAI, Anthropic, and Groq, with per-tenant API-key authentication, distributed rate limiting, and automatic provider failover with Kafka asynchronous billing.",
    stack: ["Java", "Spring Boot", "WebFlux", "Kafka", "Redis", "PostgreSQL", "Razorpay"],
  },
];

export const Projects = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07090d] px-4 pb-24 pt-28 text-white sm:px-6">
      <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(244,63,94,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(244,63,94,0.07)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-rose-500/10 blur-[130px]" />
      <div className="relative mx-auto max-w-6xl">
        <motion.header
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <div className="mb-6 flex items-center justify-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-rose-300">
            <span className="h-px w-10 bg-rose-400" />
            Selected work
            <span className="h-px w-10 bg-rose-400" />
          </div>
          <h1 className="text-5xl font-bold leading-[0.96] tracking-tight sm:text-7xl">
            Projects with a<span className="block text-rose-300">point of view.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-white/60 sm:text-xl">
            A quick overview of the products I build. Open a project later to explore the deeper engineering story.
          </p>
        </motion.header>

        <div className="grid justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              id={project.id}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, rotateX: 1.5, rotateY: -1.5 }}
              transition={{ duration: 0.7, delay: 0.08 + index * 0.08, ease: "easeOut" }}
              className="group relative flex w-full max-w-[460px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] shadow-[0_18px_60px_rgba(244,63,94,0.07)] transition-[border-color,box-shadow] duration-500 hover:border-rose-300/40 hover:shadow-[0_24px_70px_rgba(244,63,94,0.18)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0b1017]">
                {project.image ? (
                  <>
                    <motion.img
                      src={project.image}
                      alt={project.imageAlt}
                      className="h-full w-full object-cover object-top"
                      whileHover={{ scale: 1.07 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090d]/55 via-transparent to-transparent" />
                    <div className="pointer-events-none absolute -inset-y-10 -left-1/2 w-1/3 rotate-12 bg-white/20 blur-2xl opacity-0 transition-all duration-700 group-hover:left-[115%] group-hover:opacity-100" />
                  </>
                ) : (
                  <div className="relative grid h-full place-items-center overflow-hidden p-6">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(244,63,94,0.16),transparent_65%)]" />
                    <div className="relative w-full max-w-[320px]">
                      <div className="mb-3 flex items-center gap-2 text-rose-200/75">
                        <Network size={16} />
                        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.2em]">
                          Request router
                        </span>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                        <div className="mb-3 rounded-lg border border-rose-300/20 bg-rose-300/[0.07] px-3 py-2 text-center font-mono text-[0.62rem] text-rose-100/80">
                          One API · many model providers
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {["OpenAI", "Anthropic", "Groq"].map((provider) => (
                            <span
                              key={provider}
                              className="rounded-md border border-white/10 bg-white/[0.035] px-2 py-2 text-center font-mono text-[0.55rem] text-white/55"
                            >
                              {provider}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-[0.14em] text-white/75 backdrop-blur-md">
                  {project.badge}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <h2 className="text-2xl font-semibold tracking-tight">{project.title}</h2>
                    {project.badge !== "In Progress" && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-sm text-white/55 transition-colors hover:text-emerald-200"
                      >
                        <span className="size-1.5 animate-pulse rounded-full bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.9)]" />
                        Live
                      </a>
                    )}
                  </div>
                  <p className="text-sm leading-6 text-white/55">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs text-white/65"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <div className="flex items-center gap-4">
                    {project.badge !== "In Progress" && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-white"
                      >
                        <Globe2 size={17} />
                        Live
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-white"
                    >
                      <Github size={17} />
                      GitHub
                    </a>
                  </div>
                  <a
                    href={project.actionUrl}
                    {...(project.isExternalAction ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-rose-300 transition-colors hover:text-rose-200"
                  >
                    {project.actionLabel}
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
};
