import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white pt-24 pb-12 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand & Quote */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1 space-y-6">
            <h3 className="font-serif text-3xl font-bold tracking-tight text-[#D4AF37]">
              Taus Overseas
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed font-sans pr-4">
              "We're building <span className="text-gray-200 font-medium">Taus Overseas</span> to be the most reliable name in dehydrated allium exports — starting with garlic and onion, scaling toward a full spice and dehydrated vegetable portfolio."
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-white tracking-wide uppercase text-xs">Products & Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/about" className="text-gray-400 hover:text-[#D4AF37] transition-colors">About Us</Link></li>
              <li><Link href="/products/garlic" className="text-gray-400 hover:text-[#D4AF37] transition-colors">Dehydrated Garlic</Link></li>
              <li><Link href="/products/onion" className="text-gray-400 hover:text-[#D4AF37] transition-colors">Dehydrated Onion</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-[#D4AF37] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-white tracking-wide uppercase text-xs">Global Office</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#D4AF37] mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                <span>Gujarat, India<br/>Processing & Export Hub</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                <a href="mailto:export@tausoverseas.com" className="hover:text-white transition-colors">export@tausoverseas.com</a>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                <span>WhatsApp: +91 98765 43210</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-white tracking-wide uppercase text-xs">Stay Updated</h4>
            <p className="text-gray-400 text-sm mb-4">Subscribe to our newsletter for market updates and harvest reports.</p>
            <div className="flex">
              <input type="email" placeholder="Your email address" className="bg-[#111] border border-gray-800 text-white px-4 py-2 w-full text-sm focus:outline-none focus:border-[#D4AF37] transition-colors rounded-l-sm" />
              <button type="button" className="bg-[#D4AF37] text-black px-4 py-2 text-sm font-semibold rounded-r-sm hover:bg-[#F3E5AB] transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-900 text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center gap-6">
          <p>© {new Date().getFullYear()} Taus Overseas. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-5 text-xs font-mono uppercase tracking-wider text-gray-400">
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span> FSSAI Licensed</span>
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]"></span> APEDA Registered</span>
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.6)]"></span> ISO 22000</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
