import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dehydrated Onion Specs",
  description: "Premium dehydrated onion specifications including flakes, kibbled, minced, and powder forms. Export quality from India.",
};

export default function Onion() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Dehydrated Onion</h1>
        <p className="text-xl text-gray-600 font-sans">
          Premium dehydrated onion available in white and light golden varieties, processed for global markets.
        </p>
      </div>

      <div className="premium-card rounded-sm overflow-hidden mb-8 relative">
        {/* Spec Verified Stamp */}
        <div 
          className="absolute top-4 right-4 sm:top-8 sm:right-8 w-24 h-24 rounded-full border-[3px] border-primary flex items-center justify-center p-1 opacity-80 z-10 hover:scale-110 transition-transform duration-300"
          style={{ transform: "rotate(-6deg)" }}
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
                <td>Flakes, kibbled, minced, granules, powder</td>
              </tr>
              <tr>
                <th>Moisture</th>
                <td>≤6.0%</td>
              </tr>
              <tr>
                <th>Purity</th>
                <td>99%+ (sorted mechanically and manually)</td>
              </tr>
              <tr>
                <th>Varieties</th>
                <td>White (high pungency), Light Golden (sweet)</td>
              </tr>
              <tr>
                <th>Microbiology</th>
                <td>Standard, Low BAC, Extra Low BAC available</td>
              </tr>
              <tr>
                <th>HS Code</th>
                <td>0712.20</td>
              </tr>
              <tr>
                <th>Packaging</th>
                <td>14kg/20kg/25kg bags, paper/poly lined</td>
              </tr>
              <tr>
                <th>MOQ</th>
                <td>1 FCL (14MT for flakes)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="border border-border p-6 rounded-sm mb-12 bg-transparent">
        <p className="text-foreground leading-relaxed font-sans">
          "Every batch is sourced from registered growers in the Gujarat and Madhya Pradesh agricultural belts. Processing occurs strictly within FSSAI and ISO 22000 certified units. Prior to dispatch, each lot undergoes rigorous testing for moisture, ASTA color value, and microbial load. Comprehensive lab reports (COAs) are shared with buyers for every single shipment."
        </p>
      </div>

      <div className="text-center">
        <Link href="/contact" className="inline-block px-10 py-4 bg-primary text-background rounded-sm font-semibold transition-colors border border-primary">
          Get a Quote
        </Link>
      </div>
    </div>
  );
}
