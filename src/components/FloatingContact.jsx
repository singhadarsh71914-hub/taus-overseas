"use client";

const WHATSAPP_NUMBER = "91XXXXXXXXXX"; // replace with real client WhatsApp number, country code no +/spaces
const CONTACT_EMAIL = "info@tausoverseas.com"; // replace with real client email

export default function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <details className="relative group">
        
        {/* Floating Menu Items (Pops up above the button when open) */}
        <div className="absolute bottom-full right-0 mb-4 flex flex-col items-end gap-3 w-48">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 w-fit"
          >
            <span className="text-sm font-medium">WhatsApp</span>
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="flex items-center gap-2 bg-slate-900 text-white px-4 py-3 rounded-full shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 border border-slate-700 w-fit"
          >
            <span className="text-sm font-medium">Email</span>
          </a>
        </div>

        {/* Main Toggle Button */}
        <summary
          className="list-none w-14 h-14 rounded-full bg-slate-900 text-white shadow-[0_0_20px_rgba(15,23,42,0.3)] flex items-center justify-center focus:outline-none cursor-pointer hover:scale-105 transition-all duration-300 border border-slate-800 marker:hidden [&::-webkit-details-marker]:hidden group-open:bg-slate-700 ml-auto"
          aria-label="Contact options"
        >
          <svg 
            className="pointer-events-none transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-open:rotate-45" 
            width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
          >
            <path className="pointer-events-none" strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </summary>

      </details>
    </div>
  );
}
