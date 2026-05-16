import { Award, Lightbulb, Globe } from "lucide-react";
import { Reveal } from "@/hooks/useScrollReveal";

const features = [
  {
    icon: Award,
    title: "Superior Quality",
    desc: "Every product meets stringent quality standards with precision engineering and durable materials built to last.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    desc: "Advanced R&D using AutoCAD, CATIA, and SolidWorks to design cutting-edge agricultural implements.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    desc: "Serving farmers worldwide through strategic trade partnerships and a widespread distribution network.",
  },
];

const Features = () => (
  <section className="section-padding bg-card">
    <div className="container mx-auto">
      <div className="grid md:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={i * 150}>
            <div className="group text-center p-8 rounded-xl border border-border hover:border-accent/50 hover:shadow-xl transition-all duration-500 bg-card hover:-translate-y-2 h-full">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                <f.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-3">{f.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
