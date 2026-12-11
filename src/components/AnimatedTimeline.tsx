export default function AnimatedTimeline() {
  return (
    <div className="max-w-3xl mx-auto py-8">
      {/* Desktop / Tablet Timeline (Horizontal) */}
      <div className="hidden md:flex relative justify-between items-center px-4 md:px-12">
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/30 -translate-y-1/2 z-0">
          <div className="w-full h-full bg-white animate-route-line origin-left" />
        </div>
        
        <div className="relative flex flex-col items-center gap-3 group">
          <div className="w-3 h-3 rounded-full bg-white border-2 border-black z-10 relative group-hover:scale-150 transition-transform duration-300" />
          <span className="font-mono text-[10px] sm:text-xs text-white uppercase tracking-wider font-semibold shadow-black/50 drop-shadow-md">Farms (Gujarat/MP)</span>
        </div>
        
        <div className="relative flex flex-col items-center gap-3 group">
          <div className="w-3 h-3 rounded-full bg-white border-2 border-black z-10 relative group-hover:scale-150 transition-transform duration-300" />
          <span className="font-mono text-[10px] sm:text-xs text-white uppercase tracking-wider font-semibold shadow-black/50 drop-shadow-md">Processing Unit</span>
        </div>
        
        <div className="relative flex flex-col items-center gap-3 group">
          <div className="w-3 h-3 rounded-full bg-white border-2 border-black z-10 relative group-hover:scale-150 transition-transform duration-300" />
          <span className="font-mono text-[10px] sm:text-xs text-white uppercase tracking-wider font-semibold shadow-black/50 drop-shadow-md">Port</span>
        </div>
        
        <div className="relative flex flex-col items-center gap-3 group">
          <div className="w-3 h-3 rounded-full bg-white border-2 border-black z-10 relative group-hover:scale-150 transition-transform duration-300" />
          <span className="font-mono text-[10px] sm:text-xs text-white uppercase tracking-wider font-semibold shadow-black/50 drop-shadow-md">Buyer</span>
        </div>
      </div>

      {/* Mobile Timeline (Vertical) */}
      <div className="md:hidden relative flex flex-col items-start px-8 gap-8 w-fit mx-auto mt-4">
        <div className="absolute left-[2.35rem] top-2 bottom-2 w-[1px] bg-white/30 z-0">
          <div className="w-full h-full bg-white animate-route-line-vertical origin-top" />
        </div>
        
        <div className="relative flex items-center gap-4 group">
          <div className="w-3 h-3 rounded-full bg-white border-2 border-black z-10 relative group-hover:scale-150 transition-transform duration-300" />
          <span className="font-mono text-sm text-white uppercase tracking-wider font-semibold shadow-black/50 drop-shadow-md">Farms (Gujarat/MP)</span>
        </div>
        
        <div className="relative flex items-center gap-4 group">
          <div className="w-3 h-3 rounded-full bg-white border-2 border-black z-10 relative group-hover:scale-150 transition-transform duration-300" />
          <span className="font-mono text-sm text-white uppercase tracking-wider font-semibold shadow-black/50 drop-shadow-md">Processing Unit</span>
        </div>
        
        <div className="relative flex items-center gap-4 group">
          <div className="w-3 h-3 rounded-full bg-white border-2 border-black z-10 relative group-hover:scale-150 transition-transform duration-300" />
          <span className="font-mono text-sm text-white uppercase tracking-wider font-semibold shadow-black/50 drop-shadow-md">Port</span>
        </div>
        
        <div className="relative flex items-center gap-4 group">
          <div className="w-3 h-3 rounded-full bg-white border-2 border-black z-10 relative group-hover:scale-150 transition-transform duration-300" />
          <span className="font-mono text-sm text-white uppercase tracking-wider font-semibold shadow-black/50 drop-shadow-md">Buyer</span>
        </div>
      </div>
    </div>
  );
}
