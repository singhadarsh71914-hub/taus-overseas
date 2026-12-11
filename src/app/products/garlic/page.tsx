import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dehydrated Garlic Specs",
  description: "Premium dehydrated garlic specifications including flakes, granules, minced, and powder forms. Export quality from India.",
};

export default function Garlic() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Dehydrated Garlic</h1>
        <p className="text-xl text-gray-600 font-sans">
          Export-grade dehydrated garlic processed to maintain maximum pungency and natural color.
        </p>
      </div>

      <div className="premium-card rounded-sm overflow-hidden mb-16 relative">
        {/* Spec Verified Stamp */}
        <div 
          className="absolute top-4 right-4 sm:top-8 sm:right-8 w-24 h-24 rounded-full border-[3px] border-primary flex items-center justify-center p-1 opacity-80 z-10 hover:scale-110 transition-transform duration-300"
          style={{ transform: "rotate(12deg)" }}
        >
          <div className="w-full h-full rounded-full border border-primary flex items-center justify-center p-2">
            <span className="font-mono font-bold text-sm text-primary leading-none text-center">SPEC<br/>VERIFIED</span>
          </div>
        </div>

        <div className="overflow-x-auto w-full relative z-0">
          <table className="spec-table w-full min-w-[500px]">
            <tbody>
              <tr>
                <th className="w-1/3">Forms</th>
                <td>Flakes, granules, minced, powder (fine/coarse)</td>
              </tr>
              <tr>
                <th>Moisture</th>
                <td>≤6.5%</td>
              </tr>
              <tr>
                <th>Purity</th>
                <td>99%+ (foreign matter free)</td>
              </tr>
              <tr>
                <th>Mesh sizes</th>
                <td>8–16 (flakes), 16–40 (granules), 80–120 (powder)</td>
              </tr>
              <tr>
                <th>Color</th>
                <td>Natural white/cream</td>
              </tr>
              <tr>
                <th>HS Code</th>
                <td>0712.90</td>
              </tr>
              <tr>
                <th>Packaging</th>
                <td>25kg PP/HDPE bags, vacuum pouches, custom private label</td>
              </tr>
              <tr>
                <th>MOQ</th>
                <td>1 FCL (25MT) or LCL on request</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="text-center">
        <Link href="/contact" className="inline-block px-10 py-4 bg-primary text-background rounded-sm font-semibold transition-colors border border-primary">
          Get a Quote
        </Link>
      </div>
    </div>
  );
}
