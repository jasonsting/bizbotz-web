export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6">
      <main className="flex max-w-2xl flex-col items-center gap-12 py-32 text-center">
        {/* Mark */}
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
            Biz<span className="text-emerald-400">Botz</span>
          </h1>
          <p className="text-lg font-medium text-zinc-400">
            Think Better. Validate.
          </p>
        </div>

        {/* What it is */}
        <div className="flex flex-col gap-6 text-zinc-300">
          <p className="text-xl leading-relaxed">
            A personal cognitive amplifier — AI that makes you think better,
            verifiably, not just perceptibly.
          </p>
          <p className="text-base leading-relaxed text-zinc-400">
            Local-first. Sovereign. Built for one user first, then for everyone.
          </p>
        </div>

        {/* Three pillars */}
        <div className="grid w-full gap-6 sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-emerald-400">
              Amplify
            </h3>
            <p className="text-sm text-zinc-400">
              Broader range, deeper resolution, faster acquisition. Cognitive
              primitives compose into compound operations.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-emerald-400">
              Validate
            </h3>
            <p className="text-sm text-zinc-400">
              Epistemic integrity. Confidence tracks evidence. Claims are
              groundable. The amplifier protects its own output.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-emerald-400">
              Collide
            </h3>
            <p className="text-sm text-zinc-400">
              Manufactured cognitive collision. Not serendipity — engineered
              encounters between ideas that should meet but haven't.
            </p>
          </div>
        </div>

        {/* Status */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span className="text-sm font-medium text-zinc-400">
              In active development
            </span>
          </div>
          <a
            href="mailto:jason@bizbotz.org"
            className="text-sm text-emerald-400 transition-colors hover:text-emerald-300"
          >
            jason@bizbotz.org
          </a>
        </div>
      </main>

      <footer className="pb-8 text-center text-xs text-zinc-600">
        &copy; {new Date().getFullYear()} BizBotz
      </footer>
    </div>
  );
}
