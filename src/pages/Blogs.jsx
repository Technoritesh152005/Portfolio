import { createElement, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Braces,
  Check,
  Cpu,
  Database,
  Gauge,
  Layers3,
  LockKeyhole,
  MessageSquareText,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";

const architectureLayers = [
  { name: "Frontend", color: "bg-sky-300", text: "text-sky-950" },
  { name: "Middleware", color: "bg-indigo-400", text: "text-indigo-950" },
  { name: "Retrieval (RAG)", color: "bg-emerald-300", text: "text-emerald-950" },
  { name: "Semantic cache", color: "bg-amber-200", text: "text-amber-950" },
  { name: "Model routing", color: "bg-violet-300", text: "text-violet-950" },
  { name: "Tools & MCP", color: "bg-orange-300", text: "text-orange-950" },
  { name: "Backend & data", color: "bg-rose-300", text: "text-rose-950" },
  { name: "Model inference", color: "bg-cyan-300", text: "text-cyan-950" },
  { name: "Observability", color: "bg-fuchsia-300", text: "text-fuchsia-950" },
  { name: "Evaluation", color: "bg-pink-300", text: "text-pink-950" },
];

const diagramAccents = {
  frontend: { edge: "#7dd3fc", glow: "rgba(56,189,248,0.2)", shadow: "rgba(56,189,248,0.18)" },
  middleware: { edge: "#a5b4fc", glow: "rgba(129,140,248,0.18)", shadow: "rgba(129,140,248,0.16)" },
  retrieval: { edge: "#6ee7b7", glow: "rgba(52,211,153,0.18)", shadow: "rgba(52,211,153,0.16)" },
  cache: { edge: "#fde68a", glow: "rgba(251,191,36,0.17)", shadow: "rgba(251,191,36,0.15)" },
  routing: { edge: "#fdba74", glow: "rgba(251,146,60,0.18)", shadow: "rgba(251,146,60,0.16)" },
  data: { edge: "#fda4af", glow: "rgba(251,113,133,0.16)", shadow: "rgba(251,113,133,0.14)" },
  inference: { edge: "#67e8f9", glow: "rgba(34,211,238,0.17)", shadow: "rgba(34,211,238,0.15)" },
  observability: { edge: "#f0abfc", glow: "rgba(232,121,249,0.17)", shadow: "rgba(232,121,249,0.15)" },
  evaluation: { edge: "#f9a8d4", glow: "rgba(244,114,182,0.17)", shadow: "rgba(244,114,182,0.15)" },
};

const takeawayTones = {
  frontend: "border-sky-200/20 bg-sky-200/[0.04]",
  middleware: "border-indigo-200/20 bg-indigo-200/[0.04]",
  retrieval: "border-emerald-200/20 bg-emerald-200/[0.04]",
  cache: "border-amber-200/20 bg-amber-200/[0.04]",
  routing: "border-orange-200/20 bg-orange-200/[0.04]",
  data: "border-rose-200/20 bg-rose-200/[0.04]",
  inference: "border-cyan-200/20 bg-cyan-200/[0.04]",
  observability: "border-fuchsia-200/20 bg-fuchsia-200/[0.04]",
  evaluation: "border-pink-200/20 bg-pink-200/[0.04]",
};

const chapters = [
  {
    id: "frontend",
    number: "01",
    name: "Frontend layer",
    title: "The first job is making the wait feel human.",
    icon: MessageSquareText,
    accent: "text-sky-300",
    description:
      "The browser app is usually delivered as static files from a CDN edge near you. That gets the interface onto the screen quickly; it is separate from the model request that happens after you press Send.",
    detail:
      "On submit, the app sends the message with the authenticated session and conversation ID. The response can arrive over server-sent events or a streamed fetch; the UI reads chunks, renders partial text, exposes tool activity, and lets the user cancel. The model generates tokens—the browser decides how to present them.",
    note: "A stream needs lifecycle handling: recover cleanly when the connection drops, stop reading on cancel, and avoid appending the same chunk twice.",
    visual: "frontend",
  },
  {
    id: "middleware",
    number: "02",
    name: "Middleware",
    title: "A request gets checked before it gets expensive.",
    icon: ShieldCheck,
    accent: "text-indigo-300",
    description:
      "The API gateway authenticates the session, validates the request shape, assigns a trace ID, and routes it to the application. Rate limits and token budgets protect both the service and its model spend; tenant checks keep one customer’s conversation out of another’s context.",
    detail:
      "Input-size limits, moderation, and sensitive-data handling happen before context is assembled. The application then combines system instructions, conversation history, and the current question. Retrieval may add relevant, permitted passages before the request is handed onward.",
    note: "Good guardrails are mostly invisible. You notice them when the system stays safe and dependable under pressure.",
    visual: "middleware",
  },
  {
    id: "retrieval",
    number: "03",
    name: "Retrieval (RAG)",
    title: "The model may need to look things up first.",
    icon: Search,
    accent: "text-emerald-300",
    description:
      "A model only knows what made it into its context. Documents are permission-checked, split into chunks, and indexed ahead of time; at request time, the question becomes a search query—often an embedding for vector search, sometimes combined with keyword search.",
    detail:
      "Candidate passages are filtered, ranked or reranked, and added to the prompt with their source metadata. The retrieved text is evidence, not truth, and the prompt has a finite context window: a few relevant, cited chunks are usually better than every vaguely related document.",
    note: "Apply access controls during retrieval, not just after generation. A citation is useful only if the user was allowed to see its source.",
    visual: "retrieval",
  },
  {
    id: "cache",
    number: "04",
    name: "Semantic cache",
    title: "Sometimes the best model call is the one you skip.",
    icon: Zap,
    accent: "text-amber-200",
    description:
      "Before paying for inference, a semantic cache can compare the question’s meaning with earlier requests. A close match can return a cached answer immediately, without a model call—like a normal cache, except the lookup uses similarity rather than an exact string.",
    detail:
      "A hit is safe only when the answer is fresh and its scope matches the user, tenant, permissions, and relevant context. A threshold that is too loose serves confidently wrong answers; too strict, and it rarely hits. On a miss, the request continues to routing and inference.",
    note: "Caching saves time and compute only when the answer is still right for this user, with this context, now.",
    visual: "cache",
  },
  {
    id: "routing",
    number: "05",
    name: "Model routing & tools",
    title: "The system chooses how to solve the problem.",
    icon: Workflow,
    accent: "text-orange-300",
    description:
      "If there is no safe cache hit, an LLM gateway or model router selects a model based on the task, latency target, availability, and cost. A small model may be enough for classification; a complex request may need a larger one.",
    detail:
      "For work outside text generation—searching, calling an API, or running code—the model can return a structured tool call. The application validates arguments and permissions, executes the tool, then sends its result back to the model. MCP standardizes how tools are exposed; it does not make an untrusted tool call safe.",
    note: "A tool call is a proposal from the model. The application still decides whether it’s allowed and actually executes it.",
    visual: "routing",
  },
  {
    id: "data",
    number: "06",
    name: "Backend & data",
    title: "The conversation has a life outside the prompt.",
    icon: Database,
    accent: "text-rose-300",
    description:
      "The backend orchestrates the request and its dependencies. A relational store holds structured records such as users, settings, and conversation metadata; a vector database supports similarity search over document chunks. Tool services and object storage may sit alongside them.",
    detail:
      "These stores solve different problems. Production systems also need tenant-aware access, encryption, retention and deletion policies, and a deliberate choice about whether prompt or response content is ever stored in logs.",
    note: "A language model is one part of an AI product. The surrounding data and the rules around it belong to the product too.",
    visual: "data",
  },
  {
    id: "inference",
    number: "07",
    name: "Model inference",
    title: "Now the model does the part we usually picture.",
    icon: Cpu,
    accent: "text-cyan-300",
    description:
      "The assembled prompt reaches an inference server running a model. Text is tokenized, the model processes the input, then generates output one token at a time until a stop condition or response limit is reached. The serving layer streams those tokens back toward the application.",
    detail:
      "Engines such as vLLM, Hugging Face TGI, and NVIDIA Triton schedule work and batch requests so GPU memory and compute are used efficiently. Longer prompts consume more prefill work; longer answers occupy GPUs longer—which is why inference is often the largest variable cost in an AI product.",
    note: "Batching shares hardware, not conversation state. Isolation and cancellation still have to be enforced by the serving stack.",
    visual: "inference",
  },
  {
    id: "observability",
    number: "08",
    name: "Observability",
    title: "If something goes wrong, the team needs a trail.",
    icon: Activity,
    accent: "text-fuchsia-300",
    description:
      "A request may cross the browser, gateway, retriever, cache, database, tool server, and inference provider. A trace ID ties those spans together; metrics show latency, token usage, throughput, and error rates; structured logs capture useful events.",
    detail:
      "These signals help answer practical questions: did retrieval slow down, did the model time out, did a tool fail, or did the request exceed its budget? Observability should not mean retaining every raw prompt forever—redaction, access controls, and retention limits matter.",
    note: "You can’t make a system reliable by guessing which step was slow. You need to be able to see the journey.",
    visual: "observability",
  },
  {
    id: "evaluation",
    number: "09",
    name: "Evaluation",
    title: "A fluent answer and a good answer aren’t the same thing.",
    icon: Gauge,
    accent: "text-pink-300",
    description:
      "A fluent answer is not proof of a correct one. Evaluation runs representative prompts against expected behavior, measures whether retrieved evidence supports the response, checks safety and tool use, and collects reviewed user feedback.",
    detail:
      "Run the same evaluation set when prompts, retrieval settings, or models change; compare quality, latency, and cost before a rollout. Production feedback can reveal new failure cases, which become tests for the next iteration.",
    note: "The real finish line isn’t text on a screen. It’s a response that helps, with a system you can keep improving.",
    visual: "evaluation",
  },
];

const DiagramFrame = ({ children, label, tone }) => (
  <div
    aria-label={label}
    style={{ boxShadow: `0 30px 90px -50px ${diagramAccents[tone].shadow}` }}
    className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0b0f14] p-5 text-left sm:p-7"
  >
    {createElement(motion.div, {
      initial: { scaleX: 0 },
      whileInView: { scaleX: 1 },
      viewport: { once: true, amount: 0.6 },
      transition: { duration: 0.9, ease: "easeInOut" },
      style: { background: `linear-gradient(90deg, ${diagramAccents[tone].edge}, ${diagramAccents[tone].glow}, transparent)` },
      className: "absolute inset-x-0 top-0 h-px origin-left",
      "aria-hidden": true,
    })}
    <div
      style={{ background: `radial-gradient(circle at 50% 0%, ${diagramAccents[tone].glow}, transparent 62%)` }}
      className="pointer-events-none absolute inset-0"
      aria-hidden="true"
    />
    <div className="relative">{children}</div>
  </div>
);

const Connector = ({ reduceMotion }) => (
  <div className="flex h-7 items-center justify-center" aria-hidden="true">
    <span className="relative h-full w-px overflow-hidden bg-white/[0.08]">
      <motion.span
        initial={reduceMotion ? false : { y: -8, opacity: 0 }}
        whileInView={{ y: 30, opacity: [0, 1, 0] }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: reduceMotion ? 0 : 0.65, ease: "easeInOut" }}
        className="absolute left-0 top-0 h-2 w-px bg-sky-200/80"
      />
    </span>
    <ArrowDown size={12} className="-ml-[7px] mt-3 text-white/30" />
  </div>
);

const MiniLabel = ({ children }) => (
  <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-white/35 sm:text-[10px]">
    {children}
  </span>
);

const FlowGraphic = ({ type, reduceMotion }) => {
  if (type === "frontend") {
    return (
      <DiagramFrame tone="frontend" label="Request journey from a nearby CDN edge to the browser, API gateway, and streamed response">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <MiniLabel>01 · A page becomes a request</MiniLabel>
            <p className="mt-1.5 text-xs text-white/55">Two trips, one conversation.</p>
          </div>
          <span className="rounded-full border border-sky-200/15 bg-sky-200/[0.05] px-2.5 py-1 text-[9px] text-sky-100/70">
            FRONTEND
          </span>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5">
          <div className="mb-3 flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-sky-200/10 text-sky-100/80">
              <Layers3 size={14} />
            </span>
            <span className="text-[11px] font-medium text-white/75">First, load the application</span>
          </div>
          <div className="grid grid-cols-[1fr_auto_1.2fr_auto_1fr] items-center gap-2">
            <div className="rounded-lg border border-white/[0.07] bg-black/20 px-2 py-2.5 text-center">
              <span className="block text-[9px] text-white/45">You</span>
              <span className="mt-1 block text-[8px] text-white/30">browser</span>
            </div>
            <ArrowRight size={12} className="text-sky-200/55" />
            <div className="rounded-lg border border-sky-200/15 bg-sky-200/[0.06] px-2 py-2.5 text-center">
              <span className="block text-[9px] font-medium text-sky-100/85">CDN edge</span>
              <span className="mt-1 block text-[8px] text-white/40">nearby location</span>
            </div>
            <ArrowRight size={12} className="text-sky-200/55" />
            <div className="rounded-lg border border-white/[0.07] bg-black/20 px-2 py-2.5 text-center">
              <span className="block text-[9px] text-white/45">App UI</span>
              <span className="mt-1 block text-[8px] text-white/30">HTML · JS · CSS</span>
            </div>
          </div>
          <div className="relative mx-1 mt-2 h-1 overflow-hidden rounded-full bg-white/[0.05]">
            <motion.span
              initial={reduceMotion ? false : { left: "0%" }}
              animate={reduceMotion ? { left: "45%" } : { left: ["0%", "100%"] }}
              transition={{ duration: 2.4, repeat: reduceMotion ? 0 : Infinity, ease: "linear" }}
              className="absolute top-0 h-full w-[18%] rounded-full bg-sky-200/80 shadow-[0_0_12px_rgba(186,230,253,0.65)]"
            />
          </div>
          <p className="mt-2 text-center text-[8px] text-white/35">
            Static assets are served from a nearby edge—not generated by the model.
          </p>
        </div>

        <div className="my-3 flex items-center justify-center gap-2 text-[9px] text-white/35">
          <span className="h-px flex-1 bg-white/[0.07]" />
          then you send a prompt
          <span className="h-px flex-1 bg-white/[0.07]" />
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MessageSquareText size={14} className="text-sky-200/80" />
              <span className="text-[10px] font-medium text-white/70">Prompt + conversation</span>
            </div>
            <span className="font-mono text-[8px] text-white/35">POST /chat</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-md border border-white/[0.06] px-2 py-1.5 font-mono text-[8px] text-white/40">
              session_id <span className="text-emerald-200/70">valid ✓</span>
            </div>
            <div className="rounded-md border border-white/[0.06] px-2 py-1.5 font-mono text-[8px] text-white/40">
              conversation_id <span className="text-emerald-200/70">matched ✓</span>
            </div>
          </div>
          <div className="my-2.5 flex items-center gap-2">
            <span className="h-px flex-1 bg-white/[0.07]" />
            <ArrowDown size={11} className="text-sky-200/60" />
            <span className="h-px flex-1 bg-white/[0.07]" />
          </div>
          <div className="flex items-center justify-between rounded-lg border border-sky-200/15 bg-sky-200/[0.045] px-3 py-2.5">
            <span className="text-[9px] text-sky-100/80">API gateway</span>
            <span className="font-mono text-[8px] text-white/40">HTTPS · authenticated</span>
          </div>
        </div>

        <div className="mt-3 rounded-xl border border-sky-200/10 bg-sky-200/[0.025] p-3">
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-white/50">Live answer · delivered a little at a time</span>
            <span className="flex items-center gap-1 text-[8px] text-sky-100/70">
              <span className="h-1 w-1 animate-pulse rounded-full bg-sky-200 motion-reduce:animate-none" />
              receiving
            </span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1">
            {["The", " answer", " arrives", " piece", " by", " piece", "…"].map((token, index) => (
              <motion.span
                key={`${token}-${index}`}
                initial={reduceMotion ? false : { opacity: 0.25, y: 4 }}
                animate={reduceMotion ? { opacity: 0.9, y: 0 } : { opacity: [0.35, 1, 0.75], y: [3, 0, 0] }}
                transition={{ duration: 1.8, delay: index * 0.12, repeat: reduceMotion ? 0 : Infinity, repeatDelay: 0.4 }}
                className="rounded border border-white/[0.07] bg-white/[0.035] px-1.5 py-1 font-mono text-[8px] text-white/70"
              >
                {token}
              </motion.span>
            ))}
          </div>
        </div>
      </DiagramFrame>
    );
  }

  if (type === "middleware") {
    const checks = [
      { icon: LockKeyhole, title: "Identity", caption: "Who is asking?" },
      { icon: Gauge, title: "Rate limit", caption: "Is there room?" },
      { icon: ShieldCheck, title: "Policy", caption: "Is it allowed?" },
    ];
    return (
      <DiagramFrame tone="middleware" label="Request passing through identity, rate limit, and policy checks">
        <MiniLabel>Before the model call</MiniLabel>
        <div className="mt-5 flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5">
          <Braces size={16} className="shrink-0 text-indigo-200" />
          <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-white/55">
            POST /assistant/message
          </span>
          <span className="rounded bg-white/[0.06] px-2 py-1 font-mono text-[9px] text-white/40">
            HTTPS
          </span>
        </div>
        <Connector reduceMotion={reduceMotion} />
        <div className="space-y-2">
          {checks.map(({ icon: Icon, title, caption }, index) => (
            <motion.div
              key={title}
              initial={reduceMotion ? false : { opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: reduceMotion ? 0 : 0.35, delay: index * 0.1 }}
              className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3.5 py-3"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-300/10 text-indigo-200">
                {createElement(Icon, { size: 15 })}
              </span>
              <span className="flex-1 text-xs font-medium text-white/75">{title}</span>
              <span className="text-[10px] text-white/35">{caption}</span>
              <Check size={13} className="text-emerald-300/80" />
            </motion.div>
          ))}
        </div>
        <Connector reduceMotion={reduceMotion} />
        <div className="rounded-xl border border-emerald-300/15 bg-emerald-300/[0.045] px-3.5 py-3 font-mono text-[10px] text-emerald-200/75">
          request.context = verified ✓
        </div>
        <div className="mt-2 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
          <MiniLabel>Context builder</MiniLabel>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["system prompt", "conversation", "current question"].map((item) => (
              <span key={item} className="rounded-md border border-white/[0.07] px-2 py-1 font-mono text-[8px] text-white/45">
                {item}
              </span>
            ))}
          </div>
        </div>
      </DiagramFrame>
    );
  }

  if (type === "retrieval") {
    return (
      <DiagramFrame tone="retrieval" label="Question searched against documents and knowledge base before relevant context is added">
        <div className="flex items-center gap-3 rounded-xl border border-emerald-300/15 bg-emerald-300/[0.045] p-3.5">
          <Search size={15} className="text-emerald-200" />
          <span className="text-xs text-white/70">How does our leave policy work?</span>
        </div>
        <Connector reduceMotion={reduceMotion} />
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: BookOpen, title: "Handbook", rows: ["Leave policy", "Benefits guide", "Team wiki"] },
            { icon: Database, title: "Knowledge base", rows: ["Article 04", "Article 12", "Article 18"] },
          ].map(({ icon: Icon, title, rows }) => (
            <div key={title} className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
              <div className="mb-3 flex items-center gap-2 text-[10px] font-medium text-white/65">
                {createElement(Icon, { size: 13, className: "text-emerald-200/75" })}
                {title}
              </div>
              {rows.map((row, index) => (
                <div
                  key={row}
                  className={`mb-1.5 rounded px-2 py-1.5 text-[9px] ${
                    index === 0
                      ? "border border-emerald-300/15 bg-emerald-300/[0.08] text-emerald-100/80"
                      : "bg-white/[0.025] text-white/30"
                  }`}
                >
                  {row}
                </div>
              ))}
            </div>
          ))}
        </div>
        <Connector reduceMotion={reduceMotion} />
        <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5">
          <div className="mb-2 flex items-center justify-between">
            <MiniLabel>Best-matching passages</MiniLabel>
            <span className="text-[9px] text-emerald-200/60">ranked by relevance</span>
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-[92%] rounded bg-emerald-200/35" />
            <div className="h-2 w-[74%] rounded bg-emerald-200/20" />
            <div className="h-2 w-[58%] rounded bg-white/[0.07]" />
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 text-[10px] text-white/40">
          <ArrowRight size={12} className="text-emerald-200/60" />
          Relevant context joins the prompt
        </div>
      </DiagramFrame>
    );
  }

  if (type === "cache") {
    return (
      <DiagramFrame tone="cache" label="Question checked for a suitable saved answer before continuing to a model">
        <div className="mb-5 flex items-center justify-between">
          <MiniLabel>Has this meaning been answered?</MiniLabel>
          <span className="rounded-md border border-amber-200/15 bg-amber-200/[0.06] px-2 py-1 font-mono text-[9px] text-amber-100/70">
            looking for a useful saved answer
          </span>
        </div>
        <div className="space-y-3">
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5">
            <MiniLabel>New question</MiniLabel>
            <p className="mt-1 text-xs leading-5 text-white/70">I can’t get into my account.</p>
          </div>
          <div className="flex items-center justify-center gap-2 text-[10px] text-white/35">
            <span className="h-px flex-1 bg-white/[0.08]" />
            compare meaning
            <span className="h-px flex-1 bg-white/[0.08]" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-amber-200/15 bg-amber-200/[0.055] p-3">
              <span className="text-[9px] uppercase tracking-[0.12em] text-amber-100/55">Safe match</span>
              <p className="mt-2 text-[11px] leading-5 text-white/70">Show recent answer</p>
              <span className="mt-2 inline-flex items-center gap-1 text-[9px] text-amber-100/70">
                <Zap size={10} /> faster response
              </span>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
              <span className="text-[9px] uppercase tracking-[0.12em] text-white/40">No safe match</span>
              <p className="mt-2 text-[11px] leading-5 text-white/65">Continue the request</p>
              <span className="mt-2 inline-flex items-center gap-1 text-[9px] text-white/40">
                <ArrowRight size={10} /> ask the model
              </span>
            </div>
          </div>
        </div>
      </DiagramFrame>
    );
  }

  if (type === "routing") {
    return (
      <DiagramFrame tone="routing" label="Question routed to a suitable model and optionally to an approved tool">
        <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5">
          <MiniLabel>One request, different routes</MiniLabel>
          <p className="mt-1 text-xs text-white/70">What would help answer this?</p>
        </div>
        <Connector reduceMotion={reduceMotion} />
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-violet-300/15 bg-violet-300/[0.05] p-3">
            <Cpu size={15} className="mb-3 text-violet-200" />
            <span className="block text-[11px] font-medium text-white/75">A model</span>
            <span className="mt-1 block text-[9px] leading-4 text-white/40">Explain, summarise, reason</span>
          </div>
          <div className="rounded-xl border border-orange-300/15 bg-orange-300/[0.05] p-3">
            <Wrench size={15} className="mb-3 text-orange-200" />
            <span className="block text-[11px] font-medium text-white/75">A tool</span>
            <span className="mt-1 block text-[9px] leading-4 text-white/40">Search, calculate, take action</span>
          </div>
        </div>
        <Connector reduceMotion={reduceMotion} />
        <div className="rounded-xl border border-orange-300/15 bg-orange-300/[0.04] p-3.5">
          <div className="flex items-center gap-2 text-[10px] text-orange-100/75">
            <Network size={13} />
            Application checks permission, then runs the tool
          </div>
          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="rounded-md bg-white/[0.04] px-2 py-1.5 font-mono text-[9px] text-white/45">tool request</span>
            <ArrowRight size={13} className="text-white/25" />
            <span className="rounded-md bg-white/[0.04] px-2 py-1.5 font-mono text-[9px] text-white/45">tool result</span>
            <ArrowRight size={13} className="text-white/25" />
            <span className="rounded-md bg-white/[0.04] px-2 py-1.5 font-mono text-[9px] text-white/45">model reply</span>
          </div>
        </div>
      </DiagramFrame>
    );
  }

  if (type === "data") {
    return (
      <DiagramFrame tone="data" label="Backend coordinating conversation records and a separate vector search index">
        <div className="flex items-center gap-3 rounded-xl border border-rose-300/15 bg-rose-300/[0.05] p-3.5">
          <Layers3 size={15} className="text-rose-200" />
          <span className="text-xs text-white/75">Application backend</span>
          <span className="ml-auto text-[9px] text-white/35">coordinates the request</span>
        </div>
        <div className="my-3 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
            <Database size={15} className="mb-3 text-rose-200/80" />
            <span className="block text-[10px] font-medium text-white/70">Relational data</span>
            <span className="mt-2 block rounded bg-white/[0.035] px-2 py-1 text-[9px] text-white/35">users · settings</span>
            <span className="mt-1 block rounded bg-white/[0.035] px-2 py-1 text-[9px] text-white/35">conversation history</span>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
            <Network size={15} className="mb-3 text-rose-200/80" />
            <span className="block text-[10px] font-medium text-white/70">Vector index</span>
            <span className="mt-2 block text-[9px] leading-4 text-white/40">Meaning-based search across permitted content</span>
            <div className="mt-2 flex gap-1">
              {[30, 55, 40, 75, 48, 65].map((height, index) => (
                <span
                  key={index}
                  style={{ height: `${height / 2}px` }}
                  className="w-1.5 rounded-full bg-rose-200/40"
                />
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-white/[0.06] px-3 py-2 text-[9px] text-white/40">
          <LockKeyhole size={11} className="text-rose-200/60" />
          Access rules apply to both the request and its data
        </div>
      </DiagramFrame>
    );
  }

  if (type === "inference") {
    return (
      <DiagramFrame tone="inference" label="Text converted into tokens and processed by a GPU inference service">
        <MiniLabel>From text to generated tokens</MiniLabel>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {["The", " answer", " starts", " one", " token", " at", " a", " time", "…"].map((token, index) => (
            <motion.span
              key={`${token}-${index}`}
              initial={reduceMotion ? false : { opacity: 0, y: 7 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: reduceMotion ? 0 : 0.25, delay: index * 0.045 }}
              className={`rounded-md border px-2 py-1.5 font-mono text-[10px] ${
                index < 3
                  ? "border-cyan-200/15 bg-cyan-200/[0.055] text-cyan-100/75"
                  : "border-white/[0.07] bg-white/[0.025] text-white/45"
              }`}
            >
              {token}
            </motion.span>
          ))}
        </div>
        <Connector reduceMotion={reduceMotion} />
        <div className="rounded-xl border border-cyan-200/15 bg-cyan-200/[0.04] p-3.5">
          <div className="mb-3 flex items-center gap-2 text-[10px] text-cyan-100/75">
            <Cpu size={13} />
            Inference service
            <span className="ml-auto font-mono text-[9px] text-white/35">GPU</span>
          </div>
          <div className="grid grid-cols-8 gap-1">
            {Array.from({ length: 32 }, (_, index) => (
              <motion.span
                key={index}
                initial={reduceMotion ? false : { opacity: 0.2 }}
                whileInView={{ opacity: index % 4 === 0 ? 0.9 : 0.38 }}
                viewport={{ once: true }}
                transition={{ duration: reduceMotion ? 0 : 0.4, delay: index * 0.012 }}
                className="h-3 rounded-[2px] bg-cyan-200"
              />
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-2.5">
            <span className="font-mono text-[8px] text-cyan-100/65">vLLM · TGI · Triton</span>
            <span className="text-[8px] text-white/40">inference engines</span>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between text-[9px] text-white/35">
          <span>batching improves GPU utilization</span>
          <span>compute drives serving cost</span>
        </div>
      </DiagramFrame>
    );
  }

  if (type === "observability") {
    const metrics = [
      { icon: Braces, label: "Logs", value: "structured events", color: "text-sky-200" },
      { icon: Activity, label: "Traces", value: "service-to-service", color: "text-fuchsia-200" },
      { icon: Gauge, label: "Metrics", value: "latency · tokens", color: "text-emerald-200" },
      { icon: ShieldCheck, label: "Errors", value: "failure signals", color: "text-rose-200" },
    ];
    return (
      <DiagramFrame tone="observability" label="A request trace linking frontend, retrieval, model, and response with operational metrics">
        <div className="mb-5 flex items-center justify-between">
          <MiniLabel>One trace, multiple services</MiniLabel>
          <span className="font-mono text-[9px] text-white/30">req_8f12…</span>
        </div>
        <div className="space-y-2">
          {[
            { name: "Frontend", width: "w-[32%]", color: "bg-sky-300/70" },
            { name: "Retrieval", width: "w-[54%]", color: "bg-emerald-300/65" },
            { name: "Model call", width: "w-[78%]", color: "bg-violet-300/70" },
            { name: "Response", width: "w-[28%]", color: "bg-fuchsia-300/65" },
          ].map(({ name, width, color }, index) => (
            <div key={name} className="flex items-center gap-3">
              <span className="w-[72px] shrink-0 text-[9px] text-white/45">{name}</span>
              <div className="h-2 flex-1 rounded-full bg-white/[0.04]">
                <motion.div
                  initial={reduceMotion ? false : { width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: reduceMotion ? 0 : 0.5, delay: index * 0.08 }}
                  className={`h-full rounded-full ${color} ${width}`}
                />
              </div>
              <span className="w-8 text-right font-mono text-[8px] text-white/30">
                {["80ms", "140ms", "1.2s", "90ms"][index]}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {metrics.map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5">
              {createElement(Icon, { size: 13, className: color })}
              <span className="mt-2 block text-[10px] text-white/65">{label}</span>
              <span className="mt-0.5 block text-[8px] leading-4 text-white/35">{value}</span>
            </div>
          ))}
        </div>
      </DiagramFrame>
    );
  }

  return (
    <DiagramFrame tone="evaluation" label="Example question evaluated against evidence and helpfulness checks">
      <MiniLabel>Check the answer, not just the tone</MiniLabel>
      <div className="mt-5 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5">
        <span className="text-[9px] text-white/35">Question</span>
        <p className="mt-1 text-xs text-white/75">What is our refund window?</p>
      </div>
      <div className="my-3 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-rose-300/15 bg-rose-300/[0.04] p-3">
          <span className="text-[9px] text-rose-200/65">Sounds certain</span>
          <p className="mt-2 text-[10px] leading-5 text-white/55">“You can return it any time.”</p>
          <span className="mt-2 inline-flex items-center gap-1 text-[9px] text-rose-200/70">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-300" />
            not supported
          </span>
        </div>
        <div className="rounded-xl border border-emerald-300/15 bg-emerald-300/[0.04] p-3">
          <span className="text-[9px] text-emerald-200/65">Grounded in source</span>
          <p className="mt-2 text-[10px] leading-5 text-white/55">“Within 30 days, per the policy.”</p>
          <span className="mt-2 inline-flex items-center gap-1 text-[9px] text-emerald-200/70">
            <Check size={10} />
            source included
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-lg border border-white/[0.06] px-3 py-2.5 text-[9px] text-white/40">
        <Gauge size={12} className="text-pink-200/65" />
        Test quality before and after a change
      </div>
    </DiagramFrame>
  );
};

const JourneyStage = ({ activeChapter, activeIndex, reduceMotion }) => {
  const CurrentIcon = activeChapter.icon;
  const stageAccent = diagramAccents[activeChapter.id];

  return (
    <aside className="sticky top-24 hidden self-start text-left xl:block" aria-label="Live request journey diagram">
      <div className="mb-3 flex items-center justify-between px-1">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/35">
            Live system view
          </p>
          <p className="mt-1 text-[11px] text-white/45">
            One request, moving through the stack
          </p>
        </div>
        <span className="font-mono text-[9px] text-white/35">
          {String(activeIndex + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
        </span>
      </div>

      <div
        style={{ borderColor: `${stageAccent.edge}35`, boxShadow: `0 30px 100px -50px ${stageAccent.shadow}` }}
        className="rounded-3xl border bg-[#0b0f14]/95 p-3 transition-colors duration-700 sm:p-4"
      >
        <div className="mb-4 grid grid-cols-9 gap-1" aria-hidden="true">
          {chapters.map(({ id }, index) => (
            <span
              key={id}
              style={{ backgroundColor: index <= activeIndex ? `${stageAccent.edge}bb` : undefined }}
              className="h-1 rounded-full bg-white/[0.08] transition-colors duration-700"
            />
          ))}
        </div>
        <div className="mb-3 flex items-center gap-2 px-1">
          <span className={`grid h-7 w-7 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.03] ${activeChapter.accent}`}>
            {createElement(CurrentIcon, { size: 14 })}
          </span>
          <div className="min-w-0 flex-1">
            <p className={`truncate text-[10px] font-semibold uppercase tracking-[0.12em] ${activeChapter.accent}`}>
              {activeChapter.name}
            </p>
            <p className="truncate text-[9px] text-white/35">{activeChapter.title}</p>
          </div>
          <span style={{ backgroundColor: stageAccent.edge }} className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full motion-reduce:animate-none" />
        </div>

        <div className="relative" style={{ perspective: 1100 }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeChapter.id}
              initial={reduceMotion ? false : { opacity: 0, rotateY: -62, rotateX: 5, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, rotateY: 0, rotateX: 0, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, rotateY: 62, rotateX: -5, y: -12, scale: 0.96 }}
              transition={{ duration: reduceMotion ? 0 : 0.78, ease: [0.22, 1, 0.36, 1] }}
              className="origin-center"
              style={{ transformStyle: "preserve-3d" }}
            >
              <FlowGraphic type={activeChapter.visual} reduceMotion={reduceMotion} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-white/[0.07] px-1 pt-3">
          <span className="text-[8px] uppercase tracking-[0.15em] text-white/30">Request path</span>
          <span style={{ color: stageAccent.edge }} className="flex items-center gap-1 text-[9px]">
            {activeChapter.number} {activeChapter.name}
            <ArrowRight size={10} />
          </span>
        </div>
      </div>
      <p className="mt-2 px-1 text-[9px] leading-4 text-white/30">
        Scroll the article. The diagram follows the same request.
      </p>
    </aside>
  );
};

const Overview = ({ reduceMotion }) => (
  <div className="grid items-center gap-8 md:grid-cols-[0.82fr_1.18fr] md:gap-10">
    <div className="relative mx-auto w-full max-w-[340px]">
      <div className="mb-4 flex items-center gap-2 text-xs font-medium text-white/45">
        <span className="h-px w-5 bg-white/20" />
        THE SHORT VERSION
      </div>
      <div className="space-y-2.5">
        {["Your prompt", "The model", "An answer"].map((label, index) => (
          <motion.div
            key={label}
            initial={reduceMotion ? false : { opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, delay: 0.1 + index * 0.12 }}
            className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3.5"
          >
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/[0.06] font-mono text-[10px] text-white/40">
              0{index + 1}
            </span>
            <span className="text-sm text-white/75">{label}</span>
            {index < 2 && <ArrowDown size={13} className="ml-auto text-white/25" />}
          </motion.div>
        ))}
      </div>
      <p className="mt-4 text-xs leading-5 text-white/40">
        That&apos;s the part you see. It&apos;s not the whole trip.
      </p>
    </div>

    <div>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-medium text-white/45">
          <span className="h-px w-5 bg-sky-200/40" />
          WHAT&apos;S AROUND THE MODEL
        </div>
        <span className="hidden text-[10px] text-white/30 sm:block">A simplified map</span>
      </div>
      <div className="rounded-2xl border border-white/[0.08] bg-[#0b0f14]/85 p-2.5 sm:p-3">
        {architectureLayers.map(({ name, color, text }, index) => (
          <motion.div
            key={name}
            initial={reduceMotion ? false : { opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, delay: 0.14 + index * 0.045 }}
            className={`mb-1.5 flex items-center justify-between rounded-lg px-3 py-2 last:mb-0 ${color} ${text}`}
          >
            <span className="text-[11px] font-semibold sm:text-xs">{name}</span>
            {index === 0 && (
              <span className="text-[9px] font-medium uppercase tracking-[0.1em] opacity-60">
                where we&apos;ll zoom in
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

export const Blogs = () => {
  const reduceMotion = useReducedMotion();
  const [activeChapter, setActiveChapter] = useState(chapters[0].id);
  const activeIndex = chapters.findIndex(({ id }) => id === activeChapter);
  const currentChapter = chapters[activeIndex] || chapters[0];

  useEffect(() => {
    const sections = chapters
      .map(({ id }) => document.getElementById(`chapter-${id}`))
      .filter(Boolean);
    let frameId;

    const updateActiveChapter = () => {
      const readingPosition = window.innerHeight * 0.46;
      const closestSection = sections.reduce((closest, section) => {
        const bounds = section.getBoundingClientRect();
        const distance =
          readingPosition < bounds.top
            ? bounds.top - readingPosition
            : readingPosition > bounds.bottom
              ? readingPosition - bounds.bottom
              : 0;
        return distance < closest.distance
          ? { id: section.id.replace("chapter-", ""), distance }
          : closest;
      }, { id: chapters[0].id, distance: Number.POSITIVE_INFINITY });

      setActiveChapter((current) =>
        current === closestSection.id ? current : closestSection.id,
      );
    };
    const scheduleUpdate = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(updateActiveChapter);
    };

    updateActiveChapter();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <main className="relative isolate min-h-screen overflow-x-clip bg-[#080a0e] px-4 pb-20 pt-28 text-white sm:px-6 sm:pt-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14] [background-image:radial-gradient(rgba(190,205,225,0.24)_0.7px,transparent_0.7px)] [background-size:27px_27px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-20 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-sky-400/[0.07] blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl">
        <motion.header
          id="top"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.65, ease: "easeOut" }}
          className="mx-auto mb-16 max-w-3xl text-center sm:mb-20"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.025] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-sky-200/75">
            <Sparkles size={12} />
            A closer look at AI
          </div>
          <h1 className="text-balance font-serif text-4xl font-medium leading-[1.08] tracking-[-0.035em] sm:text-6xl">
            An AI call is{" "}
            <span className="bg-gradient-to-r from-sky-200 via-white to-violet-200 bg-clip-text text-transparent">
              never just
            </span>{" "}
            an API call.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
            From the outside, it looks simple: send a prompt, get an answer. Follow
            one request a little further, and you&apos;ll find a whole system quietly
            making that answer possible.
          </p>
          <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-white/35">
            <BookOpen size={13} />
            A 4-minute read
            <span className="mx-1 h-1 w-1 rounded-full bg-white/25" />
            The journey behind one prompt
          </div>
        </motion.header>

        <motion.section
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          aria-label="A simple prompt-to-answer view compared with the larger system behind an AI request"
          className="w-full rounded-3xl border border-white/[0.08] bg-white/[0.018] p-5 sm:p-8 lg:p-10"
        >
          <div className="mb-8 flex flex-col items-center gap-3 text-center sm:mb-10">
            <div className="mx-auto max-w-xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-200/70">
                The picture in our heads
              </p>
              <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight sm:text-3xl">
                One prompt in. One answer out.
              </h2>
            </div>
            <span className="rounded-full border border-white/[0.08] px-3 py-1.5 text-[10px] text-white/35">
              The real version has a few more steps
            </span>
          </div>
          <Overview reduceMotion={reduceMotion} />
        </motion.section>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: reduceMotion ? 0 : 0.65 }}
          className="mx-auto flex max-w-xl flex-col items-center py-16 text-center sm:py-24"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full border border-sky-200/15 bg-sky-200/[0.05] text-sky-200/70">
            <ArrowDown size={16} />
          </span>
          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-200/65">
            Let&apos;s follow the request
          </p>
          <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight sm:text-3xl">
            Start with the layer you can see.
          </h2>
          <p className="mt-3 text-sm leading-6 text-white/45">
            Before there&apos;s a prompt for a model, there&apos;s a person and an
            interface trying to make sense of each other.
          </p>
          <motion.div
            initial={reduceMotion ? false : { height: 0 }}
            whileInView={{ height: 44 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0 : 0.7, delay: 0.15 }}
            className="mt-5 w-px bg-gradient-to-b from-sky-200/40 to-transparent"
            aria-hidden="true"
          />
        </motion.div>

        <div className="sticky top-[58px] z-30 -mx-4 mb-5 flex items-center justify-between border-y border-white/[0.08] bg-[#080a0e]/90 px-5 py-2.5 backdrop-blur-md sm:top-[68px] sm:-mx-6 sm:px-8 xl:hidden">
            <span className="text-[10px] font-medium text-sky-100/80">
              {currentChapter.number} <span className="mx-1 text-white/25">/</span> {currentChapter.name}
            </span>
            <span className="text-[9px] text-white/35">
              {activeIndex + 1} of {chapters.length}
            </span>
        </div>
        <div className="relative mx-auto grid max-w-7xl items-start gap-8 xl:grid-cols-[minmax(0,0.92fr)_minmax(420px,1.08fr)] xl:gap-14">
          <div className="space-y-6 text-left sm:space-y-10">
            {chapters.map(({ id, number, name, title, icon: Icon, accent, description, detail, note, visual }) => {
              const isActive = activeChapter === id;
              return (
                <motion.section
                  key={id}
                  id={`chapter-${id}`}
                  aria-labelledby={`chapter-title-${id}`}
                  className="scroll-mt-24 border-b border-white/[0.08] py-12 last:border-0 sm:py-16 xl:flex xl:min-h-[74vh] xl:flex-col xl:justify-center xl:py-12"
                >
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0.35, y: 16 }}
                    animate={{ opacity: isActive ? 1 : 0.42, y: isActive ? 0 : 12 }}
                    transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto w-full max-w-2xl text-left"
                  >
                    <div className="mb-5 flex items-center gap-3">
                      <span className={`grid h-9 w-9 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.025] ${accent}`}>
                        {createElement(Icon, { size: 16 })}
                      </span>
                      <div className="mx-auto w-full max-w-[420px]">
                        <p className={`text-[10px] font-semibold uppercase tracking-[0.17em] ${accent}`}>
                          {number} / {name}
                        </p>
                        <p className="mt-1 text-[10px] text-white/30">The request, one layer deeper</p>
                      </div>
                    </div>
                    <h2 id={`chapter-title-${id}`} className="max-w-xl font-serif text-2xl font-medium leading-tight tracking-[-0.025em] sm:text-3xl">
                      {title}
                    </h2>
                    <p className="mt-5 text-[15px] leading-7 text-white/70">{description}</p>
                    <p className="mt-3 text-[15px] leading-7 text-white/60">{detail}</p>
                    <div className={`mt-5 rounded-xl border px-4 py-3 ${takeawayTones[id]}`}>
                      <span className={`mb-1.5 inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.13em] ${accent}`}>
                        <Sparkles size={11} />
                        Worth remembering
                      </span>
                      <p className="text-[13px] leading-6 text-white/75">{note}</p>
                    </div>
                    <div className="mt-7 xl:hidden">
                      <FlowGraphic type={visual} reduceMotion={reduceMotion} />
                    </div>
                  </motion.div>
                </motion.section>
              );
            })}
          </div>
          <JourneyStage
            activeChapter={currentChapter}
            activeIndex={activeIndex}
            reduceMotion={reduceMotion}
          />
        </div>

        <motion.footer
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.55 }}
          className="mx-auto max-w-2xl py-20 text-center sm:py-28"
        >
          <span className="mx-auto grid h-11 w-11 place-items-center rounded-full border border-sky-200/15 bg-sky-200/[0.05] text-sky-200/75">
            <Sparkles size={17} />
          </span>
          <h2 className="mt-5 font-serif text-2xl font-medium tracking-tight sm:text-3xl">
            The prompt is just the beginning.
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/50">
            The useful part isn&apos;t only a model that can write a convincing
            sentence. It&apos;s all the careful work around it: finding the right
            context, respecting boundaries, handling the wait, and checking whether
            the answer actually helped.
          </p>
          <a
            href="#top"
            className="group mt-7 inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.025] px-4 py-2.5 text-xs text-white/65 transition-colors hover:border-sky-200/25 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200"
          >
            Back to the overview
            <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </motion.footer>
      </div>
    </main>
  );
};
