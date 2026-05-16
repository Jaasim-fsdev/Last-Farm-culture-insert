import { Globe, Handshake, TrendingUp } from "lucide-react";
import { Reveal } from "@/hooks/useScrollReveal";

const GlobalPresence = () => (
  <section id="global" className="section-padding bg-card">
    <div className="container mx-auto">
      <Reveal>
        <div className="text-center mb-16">
          <p className="text-accent uppercase tracking-widest text-sm font-semibold mb-2">Worldwide Impact</p>
          <h2 className="section-title">Global Presence</h2>
          <div className="w-20 h-1 bg-accent mx-auto mt-4" />
          <p className="section-subtitle mt-4">
            FARMCULTURE is your reliable partner in the agricultural implements industry, serving farmers across continents.
          </p>
        </div>
      </Reveal>

      {/* Map placeholder with styled graphic */}
      <Reveal>
        <div className="relative mb-16 rounded-2xl overflow-hidden bg-primary/5 border border-border p-8 md:p-12">
          <div className="flex flex-col items-center">
            <Globe className="w-24 h-24 text-primary/30 mb-6" />
            <div className="grid md:grid-cols-3 gap-8 w-full max-w-3xl">
              {[
                { num: "50+", label: "Countries Served" },
                { num: "1000+", label: "Active Dealers" },
                { num: "10K+", label: "Products Delivered" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-4xl md:text-5xl font-serif font-bold text-primary">{stat.num}</p>
                  <p className="text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-8">
        <Reveal>
          <div className="p-8 rounded-xl border border-border bg-background hover:shadow-lg transition-shadow h-full">
            <Handshake className="w-10 h-10 text-accent mb-4" />
            <h3 className="font-serif text-xl font-bold text-foreground mb-3">Strategic Trade Partnerships</h3>
            <p className="text-muted-foreground leading-relaxed">
              We work closely with distributors and dealers across different regions, ensuring broader reach, better accessibility, and consistent support for our products worldwide.
            </p>
          </div>
        </Reveal>
        <Reveal delay={200}>
          <div className="p-8 rounded-xl border border-border bg-background hover:shadow-lg transition-shadow h-full">
            <TrendingUp className="w-10 h-10 text-accent mb-4" />
            <h3 className="font-serif text-xl font-bold text-foreground mb-3">Tailored Solutions</h3>
            <p className="text-muted-foreground leading-relaxed">
              We provide customized solutions designed to meet unique needs—adapting tiller blades for various rotary tiller models or configuring balers for different crop conditions.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default GlobalPresence;
