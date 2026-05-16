import { Factory, Leaf, Cpu, FlaskConical } from "lucide-react";
import infraBg from "@/assets/infrastructure-bg.jpg";
import { Reveal } from "@/hooks/useScrollReveal";

const items = [
  { icon: Factory, title: "Advanced Machinery", desc: "State-of-the-art manufacturing facilities with precision CNC machines ensuring scalability and accuracy." },
  { icon: Leaf, title: "Eco-Friendly Manufacturing", desc: "Energy optimization and waste reduction practices integrated into our sustainable operations." },
  { icon: Cpu, title: "Digital Engineering", desc: "AutoCAD, CATIA, and SolidWorks for precise 2D drafting, 3D modelling, and parametric design." },
  { icon: FlaskConical, title: "R&D Innovation", desc: "Integrated simulation tools evaluate strength, durability, and performance of every implement." },
];

const Infrastructure = () => (
  <section id="infrastructure" className="relative overflow-hidden">
    <img src={infraBg} alt="Manufacturing facility" loading="lazy" width={1920} height={800} className="absolute inset-0 w-full h-full object-cover" />
    <div className="absolute inset-0 bg-green-dark/85" />

    <div className="relative z-10 section-padding">
      <div className="container mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <p className="text-gold uppercase tracking-widest text-sm font-semibold mb-2">Our Capabilities</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-primary-foreground mb-4">Infrastructure & R&D</h2>
            <div className="w-20 h-1 bg-accent mx-auto mt-4" />
            <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto mt-4">
              Harnessing advanced engineering platforms to transform how agricultural equipment is conceived and developed.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 150}>
              <div className="group p-8 rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 backdrop-blur-sm hover:bg-primary-foreground/10 transition-all duration-300 h-full">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 shrink-0 rounded-lg bg-accent/20 flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                    <item.icon className="w-7 h-7 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-primary-foreground mb-2">{item.title}</h3>
                    <p className="text-primary-foreground/70 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Infrastructure;
