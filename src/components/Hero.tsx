import content from "@/data/content.json";

export default function Hero() {
  return (
    <section id="mission" className="relative overflow-hidden pt-40 pb-32">
      {/* Ambient Glow Effects */}
      <div className="pointer-events-none absolute -top-20 left-1/2 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 text-center">
        {/* Status Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/5 px-4 py-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
          </span>
          <span className="text-xs font-medium uppercase tracking-wider text-cyan-300">
            {content.mission.badge}
          </span>
        </div>

        {/* Headline */}
        <h1 className="max-w-4xl mx-auto text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
          {content.mission.title}
        </h1>

        {/* Subheadline */}
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300 leading-relaxed">
          {content.mission.headline}
        </p>

        <p className="mx-auto mt-6 max-w-3xl text-base text-slate-400 leading-relaxed">
          {content.mission.description}
        </p>

        {/* Metrics Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {content.metrics.map((metric, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm text-center"
            >
              <div className="text-3xl font-black text-cyan-400">
                {metric.value}
              </div>
              <div className="mt-2 text-sm font-bold text-white">{metric.label}</div>
              <div className="mt-1 text-xs text-slate-400">{metric.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
