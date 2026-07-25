import Link from "next/link";

export type ProjectStatus = "live" | "in-build" | "planned";

const statusStyles: Record<ProjectStatus, { dot: string; label: string; text: string }> = {
  live: { dot: "bg-emerald-400", label: "Live demo", text: "text-emerald-400" },
  "in-build": { dot: "bg-amber-400", label: "In build", text: "text-amber-400" },
  planned: { dot: "bg-zinc-500", label: "Planned", text: "text-zinc-500" },
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const s = statusStyles[status];
  return (
    <span className="inline-flex items-center gap-2">
      <span className={`h-2 w-2 rounded-full ${s.dot} ${status === "live" ? "animate-pulse" : ""}`} />
      <span className={`text-xs font-medium uppercase tracking-wider ${s.text}`}>{s.label}</span>
    </span>
  );
}

export function ProjectCard({
  href,
  title,
  status,
  stack,
  children,
}: {
  href: string;
  title: string;
  status: ProjectStatus;
  stack: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-emerald-400/40 hover:bg-zinc-900"
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-base font-semibold text-zinc-100 group-hover:text-emerald-300">
          {title}
        </h3>
        <StatusBadge status={status} />
      </div>
      <p className="text-sm leading-relaxed text-zinc-400">{children}</p>
      <p className="mt-auto pt-2 font-mono text-xs text-zinc-500">{stack}</p>
    </Link>
  );
}

export function PageShell({
  title,
  status,
  lede,
  children,
}: {
  title: string;
  status: ProjectStatus;
  lede: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16">
      <Link href="/" className="text-sm text-zinc-500 transition-colors hover:text-emerald-400">
        ← Lab
      </Link>
      <div className="mt-6 flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        </div>
        <StatusBadge status={status} />
        <p className="text-lg leading-relaxed text-zinc-300">{lede}</p>
      </div>
      <div className="mt-12 flex flex-col gap-12">{children}</div>
    </div>
  );
}

export function Section({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
        {heading}
      </h2>
      <div className="flex flex-col gap-3 text-sm leading-relaxed text-zinc-300">{children}</div>
    </section>
  );
}

export function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 rounded-lg border border-zinc-800 bg-zinc-900/40 p-4">
      <span className="font-mono text-sm text-emerald-400">{String(n).padStart(2, "0")}</span>
      <div>
        <p className="text-sm font-semibold text-zinc-100">{title}</p>
        <p className="mt-1 text-sm text-zinc-400">{children}</p>
      </div>
    </div>
  );
}
