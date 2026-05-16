export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-slate-950 overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#2dd4bf 1px, transparent 1px), linear-gradient(90deg, #2dd4bf 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Right-side visual panel */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none hidden lg:block">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #0f172a 0%, #0f4c5c 40%, #0e7490 70%, #164e63 100%)",
          }}
        />
        {/* Circuit/tech overlay lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 600 900" fill="none">
          <line x1="100" y1="0" x2="100" y2="900" stroke="#2dd4bf" strokeWidth="0.5" />
          <line x1="300" y1="0" x2="300" y2="900" stroke="#2dd4bf" strokeWidth="0.5" />
          <line x1="500" y1="0" x2="500" y2="900" stroke="#2dd4bf" strokeWidth="0.5" />
          <line x1="0" y1="200" x2="600" y2="200" stroke="#2dd4bf" strokeWidth="0.5" />
          <line x1="0" y1="450" x2="600" y2="450" stroke="#2dd4bf" strokeWidth="0.5" />
          <line x1="0" y1="700" x2="600" y2="700" stroke="#2dd4bf" strokeWidth="0.5" />
          <circle cx="100" cy="200" r="5" fill="#2dd4bf" />
          <circle cx="300" cy="450" r="8" fill="#2dd4bf" />
          <circle cx="500" cy="200" r="5" fill="#2dd4bf" />
          <circle cx="100" cy="700" r="5" fill="#2dd4bf" />
          <circle cx="500" cy="700" r="8" fill="#2dd4bf" />
          <rect x="260" y="410" width="80" height="80" rx="4" stroke="#2dd4bf" strokeWidth="1" fill="none" />
          <rect x="60" y="160" width="80" height="80" rx="4" stroke="#2dd4bf" strokeWidth="1" fill="none" />
          <rect x="460" y="660" width="80" height="80" rx="4" stroke="#2dd4bf" strokeWidth="1" fill="none" />
        </svg>
        {/* Fade left edge into bg */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-950 to-transparent" />
        {/* Teal glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-teal-500/20 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-24 pb-20">
        <div className="max-w-xl lg:max-w-2xl">
          {/* Label */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
            <span className="text-xs font-medium text-teal-300 tracking-widest uppercase">
              Trusted IT Partner for Industry Leaders
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05] mb-6">
            IT Solutions
            <br />
            <span className="text-teal-400">Built for the</span>
            <br />
            Industry.
          </h1>

          {/* Sub-headline */}
          <p className="text-lg text-slate-400 leading-relaxed mb-10 max-w-lg">
            End-to-end technology solutions for Tenaga Nasional Bhd and Main M&E Contractors —
            network infrastructure, security systems, and intelligent building platforms.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#services"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-teal-500 text-slate-950 text-sm font-semibold hover:bg-teal-400 transition-colors"
            >
              Explore Our Services
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-slate-600 text-slate-300 text-sm font-medium hover:border-teal-500 hover:text-teal-400 transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
