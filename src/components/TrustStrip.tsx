export default function TrustStrip() {
  return (
    <div id="trust-strip" className="bg-background border-y border-border py-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
          {/* FSSAI Stamp */}
          <div className="flex items-center gap-4 group cursor-default">
            <div 
              className="relative w-16 h-16 rounded-full border-[3px] border-primary flex items-center justify-center p-1 group-hover:scale-110 transition-transform duration-300"
              style={{ transform: "rotate(-3deg)" }}
            >
              <div className="w-full h-full rounded-full border border-primary flex items-center justify-center">
                <span className="font-mono font-bold text-xs text-primary leading-none text-center">FSSAI<br/>LIC</span>
              </div>
            </div>
            <span className="font-mono font-medium text-foreground tracking-tight group-hover:text-primary transition-colors">FSSAI Licensed</span>
          </div>
          
          <div className="hidden md:block w-px h-12 bg-border"></div>
          
          {/* APEDA Stamp */}
          <div className="flex items-center gap-4 group cursor-default">
            <div 
              className="relative w-16 h-16 rounded-full border-[3px] border-primary flex items-center justify-center p-1 group-hover:scale-110 transition-transform duration-300"
              style={{ transform: "rotate(4deg)" }}
            >
              <div className="w-full h-full rounded-full border border-primary flex items-center justify-center">
                <span className="font-mono font-bold text-xs text-primary leading-none text-center">APEDA<br/>REG</span>
              </div>
            </div>
            <span className="font-mono font-medium text-foreground tracking-tight group-hover:text-primary transition-colors">APEDA Registered</span>
          </div>
          
          <div className="hidden md:block w-px h-12 bg-border"></div>
          
          {/* ISO Stamp */}
          <div className="flex items-center gap-4 group cursor-default">
            <div 
              className="relative w-16 h-16 rounded-full border-[3px] border-primary flex items-center justify-center p-1 group-hover:scale-110 transition-transform duration-300"
              style={{ transform: "rotate(-2deg)" }}
            >
              <div className="w-full h-full rounded-full border border-primary flex items-center justify-center">
                <span className="font-mono font-bold text-xs text-primary leading-none text-center">ISO<br/>22000</span>
              </div>
            </div>
            <span className="font-mono font-medium text-foreground tracking-tight group-hover:text-primary transition-colors">ISO 22000 Certified</span>
          </div>
        </div>
      </div>
    </div>
  );
}
