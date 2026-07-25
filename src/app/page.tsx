import { ProjectCard } from "@/components/lab";

export default function Lab() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-20">
      {/* Hero */}
      <div className="flex flex-col gap-6">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Biz<span className="text-emerald-400">Botz</span> Lab
        </h1>
        <p className="max-w-2xl text-xl leading-relaxed text-zinc-300">
          Working Gen AI builds, not slide decks. Every project here runs:
          architecture, live demo, evaluation scorecard, and an honest account
          of where it breaks.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-zinc-400">
          The method: validate a business use case as working software with an
          agentic development harness in days, then ship it on the platform the
          proof selects. M365 Copilot you buy, Copilot Studio you make, Azure AI
          Foundry you build. The proof decides which.
        </p>
      </div>

      {/* Projects */}
      <div className="mt-16 grid gap-6 sm:grid-cols-2">
        <ProjectCard
          href="/projects/sop-assistant"
          title="Distribution SOP Assistant"
          status="in-build"
          stack="Azure AI Foundry · Azure AI Search · RAG · vector embeddings"
        >
          Retrieval-augmented assistant over pharmaceutical Good Distribution
          Practice guidance. Grounded answers with citations, backed by a
          golden-set evaluation with hallucination checks.
        </ProjectCard>

        <ProjectCard
          href="/projects/three-platforms"
          title="One Use Case, Three Platforms"
          status="in-build"
          stack="OpenAI Custom GPT · Copilot Studio · Azure AI Foundry"
        >
          The same assistant built three ways, side by side. What each platform
          gives you, what it costs you, and how the proof selects the right one
          for a given enterprise constraint.
        </ProjectCard>

        <ProjectCard
          href="/projects/data-standardization"
          title="Data Standardization Pipeline"
          status="in-build"
          stack="Python · SQL · gen-AI-assisted development · data quality"
        >
          Messy synthetic distribution data in, standardized records and an
          exception report out. Validation rules generated, tested, and
          documented with an agentic workflow.
        </ProjectCard>

        <ProjectCard
          href="/projects/evaluation"
          title="Agent Evaluation, Shown"
          status="in-build"
          stack="Golden sets · groundedness scoring · drift checks"
        >
          The discipline that separates a demo from a system: how agent output
          gets validated for accuracy, security, privacy, and suitability
          before anyone relies on it.
        </ProjectCard>
      </div>

      {/* Platform */}
      <div className="mt-16 rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-base font-semibold text-zinc-100">
            BizBot Platform
          </h3>
          <a
            href="/vision"
            className="text-sm text-emerald-400 transition-colors hover:text-emerald-300"
          >
            The vision →
          </a>
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
          Everything in this lab is built with BizBot, a local-first multi-agent
          platform: autonomous task conductors, evaluation harnesses, and
          anti-confabulation frameworks for production LLM work. The lab is the
          public proof; the platform is the private engine.
        </p>
      </div>

      {/* Contact */}
      <footer className="mt-20 flex flex-col gap-2 border-t border-zinc-800 pt-8 text-sm text-zinc-500">
        <p>
          Jason Ing · Gen AI Solutions Architect ·{" "}
          <a
            href="mailto:ingjason@gmail.com"
            className="text-emerald-400 transition-colors hover:text-emerald-300"
          >
            ingjason@gmail.com
          </a>{" "}
          ·{" "}
          <a
            href="https://www.linkedin.com/in/jason-ing"
            className="text-emerald-400 transition-colors hover:text-emerald-300"
          >
            LinkedIn
          </a>
        </p>
        <p className="text-xs text-zinc-600">
          All projects use public or synthetic data only.
        </p>
      </footer>
    </div>
  );
}
