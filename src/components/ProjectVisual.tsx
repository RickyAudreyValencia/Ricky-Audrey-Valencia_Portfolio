type ProjectVisualProps = {
  image?: string;
  type: string;
  name: string;
};

export function ProjectVisual({ image, type, name }: ProjectVisualProps) {
  if (image) {
    return (
      <div className="h-[260px] overflow-hidden bg-[#07111f] p-3 sm:h-[280px]">
        <div className="h-full overflow-hidden rounded-lg border border-white/10 bg-slate-950">
          <img
            src={image}
            alt={`${name} screenshot`}
            className={`h-full w-full object-top transition duration-700 hover:scale-[1.03] ${
              type === 'mobile' ? 'object-contain' : 'object-cover'
            }`}
            loading="lazy"
          />
        </div>
      </div>
    );
  }

  if (type === 'mobile') {
    return (
      <div className="relative flex h-[260px] items-center justify-center overflow-hidden bg-[#07111f] p-6 sm:h-[280px]">
        <div className="absolute inset-x-10 top-8 h-px bg-sky-300/20" />
        <div className="absolute bottom-8 left-8 right-8 h-24 rounded-2xl border border-white/10 bg-white/[0.03]" />
        <div className="relative h-56 w-28 rounded-[1.9rem] border-4 border-slate-700 bg-slate-950 p-2 shadow-[0_22px_70px_rgba(14,165,233,0.18)]">
          <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-slate-600" />
          <div className="h-16 rounded-xl bg-[linear-gradient(135deg,#38bdf8,#0f766e)]" />
          <div className="mt-3 space-y-2">
            <div className="h-2.5 rounded bg-slate-700" />
            <div className="h-2.5 w-4/5 rounded bg-slate-700" />
            <div className="h-8 rounded-lg border border-white/10 bg-white/10" />
            <div className="h-8 rounded-lg border border-white/10 bg-white/10" />
            <div className="grid grid-cols-3 gap-1">
              <span className="h-6 rounded bg-slate-800" />
              <span className="h-6 rounded bg-sky-400/25" />
              <span className="h-6 rounded bg-slate-800" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'api') {
    return (
      <div className="h-[280px] bg-slate-950 p-6 font-mono text-xs text-slate-300 sm:h-[300px]">
        <div className="rounded-xl border border-emerald-300/20 bg-emerald-300/10 p-4">
          <p className="text-emerald-300">POST /api/auth/login</p>
          <p className="mt-3 text-sky-300">{'{'}</p>
          <p className="pl-4">"status": "success",</p>
          <p className="pl-4">"token": "jwt.secure.payload",</p>
          <p className="pl-4">"database": "connected"</p>
          <p className="text-sky-300">{'}'}</p>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          <span className="h-12 rounded-lg bg-white/10" />
          <span className="h-12 rounded-lg bg-sky-400/20" />
          <span className="h-12 rounded-lg bg-white/10" />
        </div>
      </div>
    );
  }

  return (
    <div className="h-[260px] overflow-hidden bg-[#07111f] p-5 sm:h-[280px]">
      <div className="flex h-full overflow-hidden rounded-xl border border-white/10 bg-slate-950/70">
        <aside className="hidden w-24 border-r border-white/10 bg-white/[0.03] p-3 sm:block">
          <div className="mb-5 h-7 w-7 rounded-lg bg-sky-400/80" />
          <div className="space-y-2">
            <span className="block h-2 rounded bg-slate-700" />
            <span className="block h-2 w-4/5 rounded bg-slate-800" />
            <span className="block h-2 rounded bg-slate-800" />
            <span className="block h-2 w-2/3 rounded bg-slate-800" />
          </div>
          <div className="mt-8 space-y-2">
            <span className="block h-8 rounded-lg bg-white/10" />
            <span className="block h-8 rounded-lg bg-white/5" />
          </div>
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div>
              <div className="h-2.5 w-32 rounded bg-slate-500" />
              <div className="mt-2 h-2 w-20 rounded bg-slate-700" />
            </div>
            <span className="h-8 w-20 rounded-lg bg-sky-400/20" />
          </div>
          <div className="grid flex-1 gap-3 p-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
                <div className="h-2 w-10 rounded bg-slate-600" />
                <div className="mt-4 h-6 w-14 rounded bg-slate-300/80" />
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
                <div className="h-2 w-12 rounded bg-slate-600" />
                <div className="mt-4 h-6 w-16 rounded bg-sky-300/70" />
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
                <div className="h-2 w-9 rounded bg-slate-600" />
                <div className="mt-4 h-6 w-12 rounded bg-emerald-300/70" />
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
              <div className="mb-3 flex items-center justify-between">
                <span className="h-2 w-24 rounded bg-slate-600" />
                <span className="h-2 w-12 rounded bg-slate-700" />
              </div>
              <div className="space-y-2">
                {[0, 1, 2, 3].map((item) => (
                  <div key={item} className="grid grid-cols-[1fr_0.7fr_52px] gap-3">
                    <span className="h-2.5 rounded bg-slate-800" />
                    <span className="h-2.5 rounded bg-slate-800" />
                    <span className="h-2.5 rounded bg-sky-400/20" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="border-t border-white/10 px-4 py-2 text-xs font-medium text-slate-500">{name}</p>
        </div>
      </div>
    </div>
  );
}
