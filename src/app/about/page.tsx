import type { Metadata } from "next";
import TrustStrip from "@/components/TrustStrip";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Taus Overseas' commitment to quality, direct farm contracts, and global food-safety standards in dehydrated allium exports.",
};

export default function About() {
  return (
    <div className="flex flex-col">
      <div className="relative border-b border-border py-24 md:py-32 overflow-hidden">
        <Image src="/images/about-farm.avif" alt="Farmer harvesting vegetables in India" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-white">About Taus Overseas</h1>
          <p className="text-xl text-white/90 leading-relaxed font-serif italic drop-shadow-md">
            "Building the most reliable name in dehydrated allium exports."
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16 md:py-24 space-y-20">
        <section className="grid md:grid-cols-2 gap-12 items-center">
          <div className="prose prose-lg text-gray-700">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-6">Our Foundation</h2>
            <p className="leading-relaxed">
              <span className="font-semibold text-gray-900">Taus Overseas</span> is an India-based export house specializing in dehydrated allium products — primarily garlic and onion in all processed forms. We recognize that in the global spice and food manufacturing industries, consistency and safety are non-negotiable. 
            </p>
            <p className="leading-relaxed">
              By working directly with contracted farms and FSSAI-licensed processing units, we bypass opaque supply chains. This direct approach gives our buyers full traceability from soil to shipment, ensuring that every batch meets stringent international parameters before it leaves our facilities.
            </p>
          </div>
          <div className="relative aspect-square md:aspect-[4/3] rounded-sm overflow-hidden premium-card">
            <Image src="/images/about-second.png" alt="Spice processing unit" fill className="object-cover" />
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-serif font-bold text-foreground mb-8 text-center">Why Buyers Work With Us</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="premium-card p-8 rounded-sm">
              <h3 className="text-xl font-bold mb-3 text-primary">Farm-Level Traceability</h3>
              <p className="text-gray-600">
                We contract directly with growers in India's prime agricultural belts. We know exactly where our raw materials come from, ensuring consistent flavor profiles and pesticide compliance.
              </p>
            </div>
            <div className="premium-card p-8 rounded-sm">
              <h3 className="text-xl font-bold mb-3 text-primary">Certified Processing</h3>
              <p className="text-gray-600">
                All processing takes place in FSSAI and ISO 22000 certified units. From dehydration to sorting and packing, we adhere to global hygiene and safety standards.
              </p>
            </div>
            <div className="premium-card p-8 rounded-sm">
              <h3 className="text-xl font-bold mb-3 text-primary">Strict Quality Control</h3>
              <p className="text-gray-600">
                Every shipment is backed by comprehensive lab reports (COAs) testing for moisture, ASTA color, and microbial limits. No surprises upon arrival.
              </p>
            </div>
            <div className="premium-card p-8 rounded-sm">
              <h3 className="text-xl font-bold mb-3 text-primary">Long-Term Partnership</h3>
              <p className="text-gray-600">
                We aren't looking for spot trades; we're building long-term supply partnerships. Reliable communication, transparent pricing, and on-time execution are our core tenets.
              </p>
            </div>
          </div>
        </section>
      </div>

      <div className="mt-auto">
        <TrustStrip />
      </div>
    </div>
  );
}
