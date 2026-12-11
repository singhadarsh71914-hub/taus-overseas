import Link from "next/link";
import TrustStrip from "@/components/TrustStrip";
import AnimatedTimeline from "@/components/AnimatedTimeline";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden border-b border-border py-24 sm:py-32 lg:py-40 bg-black">
        <Image src="/images/new-hero.png" alt="Hero background" fill className="object-cover opacity-80" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90 backdrop-blur-[2px]" />
        
        {/* Floating Ambient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-[#D4AF37]/20 rounded-full blur-[100px] animate-float pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-primary/40 rounded-full blur-[120px] animate-float pointer-events-none" style={{ animationDelay: '2s' }} />
        
        <div className="relative max-w-5xl mx-auto text-center space-y-12 px-4 w-full">
          <div className="space-y-6">
            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-serif font-extrabold leading-tight tracking-tighter drop-shadow-2xl">
              <span className="text-white">Taus</span> <span className="text-gradient">Overseas</span>
              <span className="block mt-6 text-2xl sm:text-3xl lg:text-4xl font-light tracking-wide text-white/90 drop-shadow-lg">
                Farm to Freight, Without Compromise.
              </span>
            </h1>
            <p className="max-w-3xl mx-auto text-lg sm:text-xl text-white/90 leading-relaxed font-sans">
              Premium dehydrated garlic & onion, sourced direct from India's growing belts, processed to global food-safety standards, and delivered on time, every time.
            </p>
          </div>

          {/* Supply Chain Route Line */}
          <AnimatedTimeline />

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-12 relative z-10">
            <Link href="/contact" className="group relative w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-black rounded-full font-bold uppercase tracking-widest text-sm transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(212,175,55,0.6)] text-center overflow-hidden">
              <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
              <span className="relative z-10">Get a Quote</span>
            </Link>
            <a href="/catalogue.pdf" target="_blank" rel="noopener noreferrer" className="group w-full sm:w-auto px-10 py-4 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 hover:border-white text-white rounded-full font-bold uppercase tracking-widest text-sm transition-all duration-500 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] text-center">
              Product Catalogue
            </a>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <TrustStrip />

      {/* About/Trust Block */}
      <section className="py-20 px-4 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-serif font-bold mb-6">Traceability from Soil to Shipment</h2>
        <p className="text-xl text-gray-600 leading-relaxed">
          <span className="font-semibold text-gray-900">Taus Overseas</span> is an India-based export house specializing in dehydrated allium products — garlic and onion in all processed forms. We work directly with contracted farms and FSSAI-licensed processing units, giving buyers full traceability from soil to shipment.
        </p>
        <div className="mt-8">
          <Link href="/about" className="text-primary font-semibold hover:text-primary-hover inline-flex items-center gap-2 group">
            Learn more about our standards
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
        <div className="mt-12 relative w-full h-64 sm:h-96 rounded-lg overflow-hidden shadow-lg border border-border">
          <Image src="/images/pic4.png" alt="Processing Facility" fill className="object-cover" />
        </div>
      </section>

      {/* Product Teasers */}
      <section className="bg-card py-24 px-4 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Our Core Products</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Export-grade dehydrated alliums tailored for global food manufacturing, spice blending, and repacking.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Garlic Card */}
            <Link href="/products/garlic" className="group block premium-card rounded-sm overflow-hidden">
              <div className="aspect-[4/3] bg-gray-200 relative overflow-hidden">
                <Image src="/images/pic3.png" alt="Dehydrated Garlic" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif font-bold mb-2 group-hover:text-primary transition-colors">Dehydrated Garlic</h3>
                <p className="text-gray-600 mb-6 line-clamp-2">Available in flakes, granules, minced, and fine/coarse powder. 99%+ purity, naturally white.</p>
                <span className="text-primary font-semibold inline-flex items-center gap-2">
                  View Spec <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </div>
            </Link>

            {/* Onion Card */}
            <Link href="/products/onion" className="group block premium-card rounded-sm overflow-hidden">
              <div className="aspect-[4/3] bg-gray-200 relative overflow-hidden">
                <Image src="/images/new-onion.jpg" alt="Dehydrated Onion" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif font-bold mb-2 group-hover:text-primary transition-colors">Dehydrated Onion</h3>
                <p className="text-gray-600 mb-6 line-clamp-2">White and light golden varieties. Available in flakes, kibbled, minced, granules, and powder.</p>
                <span className="text-primary font-semibold inline-flex items-center gap-2">
                  View Spec <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
