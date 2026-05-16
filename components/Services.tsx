const services = [
  {
    gradient: "from-slate-900 via-cyan-950 to-cyan-900",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: "Network Infrastructure",
    description: "Structured cabling, LAN/WAN, fibre optic, and wireless solutions for industrial and commercial facilities.",
  },
  {
    gradient: "from-slate-900 via-slate-800 to-teal-900",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "CCTV & Security Systems",
    description: "IP surveillance, access control, alarm systems, and video analytics for TNB substations and M&E sites.",
  },
  {
    gradient: "from-slate-900 via-blue-950 to-blue-900",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="1" />
        <path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    ),
    title: "Building Management Systems",
    description: "Integrated BMS covering HVAC automation, energy monitoring, and lighting control for smart buildings.",
  },
  {
    gradient: "from-slate-900 via-indigo-950 to-indigo-900",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: "System Integration",
    description: "SCADA, IoT sensors, and OT platform integration across electrical, mechanical, and IT systems.",
  },
  {
    gradient: "from-slate-900 via-teal-950 to-emerald-900",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
      </svg>
    ),
    title: "IT Support & Maintenance",
    description: "Preventive maintenance, helpdesk services, and emergency response to keep your infrastructure running.",
  },
  {
    gradient: "from-slate-900 via-slate-800 to-cyan-950",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
    title: "Data Centre & Server Solutions",
    description: "Rack deployment, server config, UPS systems, and cloud-readiness for mission-critical environments.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-400 mb-3">
              What We Do
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
              Our Services
            </h2>
          </div>
          <p className="text-slate-400 max-w-sm text-sm leading-relaxed">
            Comprehensive IT solutions engineered for utility providers and M&E contractors.
          </p>
        </div>

        {/* Services grid — 3 columns, cards with gradient image backgrounds */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, i) => (
            <div
              key={i}
              className={`group relative rounded-2xl overflow-hidden bg-gradient-to-br ${service.gradient} border border-slate-700/50 hover:border-teal-500/40 transition-all duration-300 cursor-pointer`}
            >
              {/* Gradient overlay shimmer on hover */}
              <div className="absolute inset-0 bg-teal-500/0 group-hover:bg-teal-500/5 transition-colors duration-300" />

              <div className="relative p-7 flex flex-col gap-5 h-full min-h-[220px]">
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-teal-400 shrink-0">
                  {service.icon}
                </div>

                {/* Text */}
                <div className="flex flex-col gap-2 flex-1">
                  <h3 className="text-base font-semibold text-white">{service.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{service.description}</p>
                </div>

                {/* Learn more */}
                <div className="flex items-center gap-1.5 text-teal-400 text-xs font-semibold uppercase tracking-wider group-hover:gap-2.5 transition-all">
                  <span>Learn more</span>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
