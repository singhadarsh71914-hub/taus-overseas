"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center gap-2">
            <Link href="/" className="font-serif text-2xl font-bold tracking-tight text-foreground">
              Taus Overseas
            </Link>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="/" className="text-foreground/80 hover:text-primary transition-colors font-medium">Home</Link>
            <Link href="/about" className="text-foreground/80 hover:text-primary transition-colors font-medium">About</Link>
            <div className="relative group">
              <button className="text-foreground/80 group-hover:text-primary transition-colors font-medium flex items-center gap-1 py-4">
                Products
                <svg className="transition-transform duration-300 group-hover:-rotate-180" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              {/* Premium Desktop Dropdown */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-64 bg-white/95 backdrop-blur-2xl border border-slate-200/50 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] rounded-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 p-2 transform group-hover:translate-y-0 translate-y-2">
                <div className="flex flex-col">
                  <Link href="/products/garlic" className="group/link flex flex-col px-4 py-3 hover:bg-slate-50 rounded-xl transition-all duration-200">
                    <span className="text-sm font-semibold text-slate-900 group-hover/link:text-primary transition-colors">Dehydrated Garlic</span>
                    <span className="text-xs text-slate-500 mt-0.5">Premium flakes & powder</span>
                  </Link>
                  <Link href="/products/onion" className="group/link flex flex-col px-4 py-3 hover:bg-slate-50 rounded-xl transition-all duration-200">
                    <span className="text-sm font-semibold text-slate-900 group-hover/link:text-primary transition-colors">Dehydrated Onion</span>
                    <span className="text-xs text-slate-500 mt-0.5">Export quality white/red</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center">
            <Link href="/contact" className="bg-primary hover:bg-[#1b2d45] text-background px-6 py-2.5 rounded-full font-medium transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 duration-300 border border-primary">
              Get a Quote
            </Link>
          </div>

          {/* Mobile Menu Native HTML Details/Summary */}
          <div className="md:hidden flex items-center">
            <details id="mobile-menu-details" className="relative group">
              <summary className="list-none cursor-pointer text-foreground p-2 focus:outline-none marker:hidden [&::-webkit-details-marker]:hidden bg-transparent hover:bg-slate-100 rounded-full transition-colors">
                <div className="relative w-6 h-6">
                  {/* Hamburger Icon (visible when closed) */}
                  <svg className="absolute inset-0 w-6 h-6 pointer-events-none group-open:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                  {/* Close 'X' Icon (visible when open) */}
                  <svg className="absolute inset-0 w-6 h-6 pointer-events-none hidden group-open:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
              </summary>
              
              {/* Premium Mobile Menu Container */}
              <div className="absolute top-full right-0 w-[calc(100vw-2rem)] max-w-xs mt-2 bg-white/95 backdrop-blur-2xl border border-slate-200/60 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] rounded-3xl p-6 flex flex-col space-y-6">
                <div className="flex flex-col space-y-4">
                  <Link href="/" className="text-lg font-semibold text-slate-800 hover:text-primary transition-colors flex items-center justify-between group/mob" onClick={() => document.getElementById("mobile-menu-details")?.removeAttribute("open")}>
                    Home <span className="opacity-0 -translate-x-4 group-hover/mob:opacity-100 group-hover/mob:translate-x-0 transition-all text-primary text-sm">→</span>
                  </Link>
                  <div className="w-full h-px bg-slate-100"></div>
                  
                  <Link href="/about" className="text-lg font-semibold text-slate-800 hover:text-primary transition-colors flex items-center justify-between group/mob" onClick={() => document.getElementById("mobile-menu-details")?.removeAttribute("open")}>
                    About <span className="opacity-0 -translate-x-4 group-hover/mob:opacity-100 group-hover/mob:translate-x-0 transition-all text-primary text-sm">→</span>
                  </Link>
                  <div className="w-full h-px bg-slate-100"></div>
                  
                  <div className="flex flex-col space-y-3">
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">Products</span>
                    <div className="flex flex-col space-y-3 pl-2">
                      <Link href="/products/garlic" className="text-base font-medium text-slate-700 hover:text-primary transition-colors flex items-center gap-2" onClick={() => document.getElementById("mobile-menu-details")?.removeAttribute("open")}>
                        <div className="w-1.5 h-1.5 rounded-full bg-primary/40"></div> Dehydrated Garlic
                      </Link>
                      <Link href="/products/onion" className="text-base font-medium text-slate-700 hover:text-primary transition-colors flex items-center gap-2" onClick={() => document.getElementById("mobile-menu-details")?.removeAttribute("open")}>
                        <div className="w-1.5 h-1.5 rounded-full bg-primary/40"></div> Dehydrated Onion
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <Link href="/contact" className="block w-full py-3.5 bg-primary hover:bg-[#1b2d45] text-background text-center font-medium rounded-2xl transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5 duration-300" onClick={() => document.getElementById("mobile-menu-details")?.removeAttribute("open")}>
                    Get a Quote
                  </Link>
                </div>
              </div>
            </details>
          </div>
        </div>
      </div>
    </nav>
  );
}
