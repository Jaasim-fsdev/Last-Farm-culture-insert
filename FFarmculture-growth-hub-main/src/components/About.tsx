import { Eye, Target, MessageSquare, Users, Shield, Heart, Star, Crown } from "lucide-react";
import aboutBg from "@/assets/about-bg.jpg";
import { Reveal } from "@/hooks/useScrollReveal";

const coreValues = [
  { icon: Users, title: "Collaboration", desc: "Meaningful partnerships and shared expertise driving collective success." },
  { icon: Shield, title: "Integrity", desc: "Transparent, ethical, and accountable in all our actions and decisions." },
  { icon: Heart, title: "Passion", desc: "Deep sense of purpose pushing us to go beyond expectations." },
  { icon: Star, title: "Quality", desc: "Excellence as a standard—reliable, high-quality outcomes always." },
  { icon: Crown, title: "Leadership", desc: "Leading with vision, courage, innovation, and higher benchmarks." },
];

const About = () => (
  <section id="about" className="section-padding bg-background">
    <div className="container mx-auto">
      <Reveal>
        <div className="text-center mb-16">
          <p className="text-accent uppercase tracking-widest text-sm font-semibold mb-2">Who We Are</p>
          <h2 className="section-title">About FARMCULTURE</h2>
          <div className="w-20 h-1 bg-accent mx-auto mt-4" />
        </div>
      </Reveal>

      {/* Intro */}
      <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
        <Reveal>
          <div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Established in 2026, FARMCULTURE is strategically located in Devakottai. Agriculture has always been the foundation of a strong and sustainable economy. At the heart of successful farming lies effective soil preparation—where precise and scientific ploughing plays a vital role.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our comprehensive product portfolio includes primary and secondary tillage implements, weeding equipment, post-harvest baling machinery, rotary tillers, and reversible ploughs. With a strong focus on innovation, quality, and reliability, FARMCULTURE has grown to become one of the prominent global manufacturers of tillage tools.
            </p>
          </div>
        </Reveal>
        <Reveal delay={200}>
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img src={aboutBg} alt="Agricultural equipment close-up" loading="lazy" width={1200} height={800} className="w-full h-80 object-cover hover:scale-105 transition-transform duration-700" />
          </div>
        </Reveal>
      </div>

      {/* Vision & Mission */}
      <div className="grid md:grid-cols-2 gap-8 mb-20">
        <Reveal>
          <div className="p-8 rounded-xl bg-gradient-primary text-primary-foreground h-full">
            <div className="flex items-center gap-3 mb-4">
              <Eye className="w-8 h-8 text-gold" />
              <h3 className="font-serif text-2xl font-bold">Our Vision</h3>
            </div>
            <p className="leading-relaxed text-primary-foreground/85">
              Strive for excellence in the manufacturing of farm equipment and tools by delivering superior quality products, becoming the preferred choice of farmers, and expanding as a progressive company in both national and international markets.
            </p>
          </div>
        </Reveal>
        <Reveal delay={200}>
          <div className="p-8 rounded-xl bg-gradient-primary text-primary-foreground h-full">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-8 h-8 text-gold" />
              <h3 className="font-serif text-2xl font-bold">Our Mission</h3>
            </div>
            <p className="leading-relaxed text-primary-foreground/85">
              To design and deliver need-based agricultural equipment with superior quality by fostering innovation, building an efficient manufacturing system through a strong quality management culture, and nurturing leadership across every level.
            </p>
          </div>
        </Reveal>
      </div>

      {/* CEO Message */}
      <Reveal>
        <div className="mb-20 p-8 md:p-12 rounded-2xl border border-border bg-card shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <MessageSquare className="w-8 h-8 text-accent" />
            <h3 className="font-serif text-2xl font-bold text-foreground">CEO Message</h3>
          </div>
          <blockquote className="text-muted-foreground leading-relaxed italic border-l-4 border-accent pl-6">
            "At FARMCULTURE, we go beyond manufacturing agricultural implements—we create solutions that strengthen farming and support the very foundation of our economy. Innovation remains at the core of everything we do, enabling us to design advanced equipment that meets the changing demands of modern agriculture. I sincerely thank every member of the FARMCULTURE family for your commitment and hard work."
          </blockquote>
          <p className="mt-6 font-semibold text-foreground">GUGANITIN S</p>
          <p className="text-accent text-sm">CEO, FARMCULTURE</p>
        </div>
      </Reveal>

      {/* Core Values */}
      <Reveal>
        <div className="text-center mb-10">
          <p className="text-accent uppercase tracking-widest text-sm font-semibold mb-2">What Drives Us</p>
          <h3 className="font-serif text-3xl font-bold text-foreground">Core Values</h3>
        </div>
      </Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {coreValues.map((v, i) => (
          <Reveal key={v.title} delay={i * 100}>
            <div className="text-center p-6 rounded-xl border border-border hover:border-accent/40 hover:shadow-lg transition-all duration-300 bg-card group h-full">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                <v.icon className="w-7 h-7 text-accent" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">{v.title}</h4>
              <p className="text-sm text-muted-foreground">{v.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default About;
