import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 pb-10 border-b border-slate-800">
          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-1 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-white flex items-center justify-center shrink-0">
                <Image
                  src="/logo.jpg"
                  alt="IE TECH IT Logo"
                  width={40}
                  height={40}
                  className="object-contain w-full h-full"
                />
              </div>
              <span className="text-sm font-semibold tracking-tight">IE TECH IT SDN BHD</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Professional IT solutions for Malaysia&rsquo;s utility and M&E industries.
            </p>
            <div className="flex gap-3 mt-1">
              <a href="#" aria-label="LinkedIn" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-teal-500/20 hover:text-teal-400 flex items-center justify-center transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a href="#" aria-label="WhatsApp" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-teal-500/20 flex items-center justify-center transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">Services</span>
            <ul className="flex flex-col gap-2.5">
              {["Network Infrastructure", "CCTV & Security", "Building Management", "System Integration", "IT Support", "Data Centre"].map((item) => (
                <li key={item}>
                  <span className="text-sm text-slate-400 hover:text-teal-400 transition-colors cursor-pointer">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">Company</span>
            <ul className="flex flex-col gap-2.5">
              {["About Us", "Our Projects", "Certifications", "Careers"].map((item) => (
                <li key={item}>
                  <span className="text-sm text-slate-400 hover:text-teal-400 transition-colors cursor-pointer">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">Contact</span>
            <ul className="flex flex-col gap-3">
              <li className="flex flex-col gap-0.5">
                <span className="text-xs text-slate-600 uppercase tracking-wider">Phone</span>
                <span className="text-sm text-slate-400">+60 3-XXXX XXXX</span>
              </li>
              <li className="flex flex-col gap-0.5">
                <span className="text-xs text-slate-600 uppercase tracking-wider">General</span>
                <span className="text-sm text-slate-400">info@ietechit.com.my</span>
              </li>
              <li className="flex flex-col gap-0.5">
                <span className="text-xs text-slate-600 uppercase tracking-wider">Sales</span>
                <a href="mailto:sales@ie-tech.com.my" className="text-sm text-teal-400 hover:text-teal-300 transition-colors">
                  sales@ie-tech.com.my
                </a>
              </li>
              <li className="flex flex-col gap-0.5">
                <span className="text-xs text-slate-600 uppercase tracking-wider">Location</span>
                <span className="text-sm text-slate-400">Kuala Lumpur, Malaysia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <span>&copy; {new Date().getFullYear()} IE TECH IT SDN BHD. All rights reserved.</span>
          <div className="flex gap-6">
            <span className="hover:text-slate-400 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
