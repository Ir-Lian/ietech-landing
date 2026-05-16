const reviews = [
  {
    name: "Ahmad Fadzil bin Roslan",
    title: "Senior Project Manager",
    company: "Tenaga Nasional Bhd",
    quote:
      "IE TECH IT delivered a flawless network infrastructure upgrade across our substations. Their team understood the operational criticality of our environment and executed with zero downtime. Truly a reliable partner.",
    rating: 5,
  },
  {
    name: "Lim Chee Keong",
    title: "Contracts Director",
    company: "Permasteelisa M&E Sdn Bhd",
    quote:
      "We engaged IE TECH IT for CCTV and access control on a large-scale M&E project. Their technical knowledge and on-site responsiveness were outstanding. Delivery was ahead of schedule.",
    rating: 5,
  },
  {
    name: "Mohd Hafizuddin Aziz",
    title: "Facilities & IT Manager",
    company: "TNB Energy Services",
    quote:
      "The BMS integration work they completed for our regional office is exactly what we envisioned. Energy consumption dropped by 18% in the first quarter after go-live. Highly recommended.",
    rating: 5,
  },
  {
    name: "Rajesh Nair",
    title: "Head of Engineering",
    company: "Global M&E Contractors Sdn Bhd",
    quote:
      "Fast response time, professional engineers, and competitive pricing. IE TECH IT has been our preferred IT partner for three years running. Their support team is always available.",
    rating: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#2dd4bf">
          <path d="M7 1l1.545 3.13 3.455.502-2.5 2.437.59 3.44L7 8.885l-3.09 1.624.59-3.44L2 4.632l3.455-.502L7 1z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-400 mb-3">
            Client Testimonials
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-slate-400 leading-relaxed">
            Our clients include Malaysia&rsquo;s leading utility provider and top-tier M&E contractors.
          </p>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-y border-slate-800 mb-14">
          {[
            { value: "50+", label: "Projects Delivered" },
            { value: "8+", label: "Years Experience" },
            { value: "100%", label: "Client Retention" },
            { value: "24/7", label: "Support Available" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="text-3xl font-bold tracking-tight text-teal-400">{stat.value}</span>
              <span className="text-sm text-slate-400">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Reviews — editorial mixed grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="group p-7 rounded-2xl border border-slate-700/60 bg-slate-800/40 hover:border-teal-500/30 hover:bg-slate-800/70 transition-all flex flex-col gap-5"
            >
              <StarRating count={review.rating} />
              <p className="text-base text-slate-300 leading-relaxed">
                &ldquo;{review.quote}&rdquo;
              </p>
              <div className="mt-auto pt-4 border-t border-slate-700/50 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-teal-500 to-cyan-700 flex items-center justify-center text-xs font-bold text-white shrink-0">
                  {review.name.charAt(0)}
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-semibold text-white">{review.name}</span>
                  <span className="text-xs text-slate-500">{review.title} &middot; {review.company}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
