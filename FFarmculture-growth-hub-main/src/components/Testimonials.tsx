import { Star, Quote } from "lucide-react";
import { Reveal } from "@/hooks/useScrollReveal";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Farmer, Punjab",
    text: "FARMCULTURE's tiller blades have transformed our farming efficiency. The quality is outstanding and they last much longer than any other brand we've used. Highly recommended!",
    rating: 5,
  },
  {
    name: "Mohamed Ashraf",
    role: "Dealer, Tamil Nadu",
    text: "As a distributor, I can confidently say FARMCULTURE products have the best build quality in the market. Customer satisfaction rates are consistently high and returns are almost zero.",
    rating: 5,
  },
  {
    name: "Suresh Patel",
    role: "Farm Owner, Gujarat",
    text: "We purchased the double axle trailer and reversible plough. Both are exceptional in performance. Their team also provided excellent after-sales support.",
    rating: 5,
  },
  {
    name: "David Okonkwo",
    role: "Importer, Nigeria",
    text: "We've been importing FARMCULTURE implements for two years now. The quality matches international standards and their export team is very professional and responsive.",
    rating: 5,
  },
  {
    name: "Anand Sharma",
    role: "Agricultural Contractor, MP",
    text: "The heavy duty cultivator from FARMCULTURE is a game-changer. It handles tough soil conditions effortlessly. Great value for money with unmatched durability.",
    rating: 5,
  },
  {
    name: "Karuppiah M",
    role: "Farmer, Sivagangai",
    text: "Being from the same district, I've watched FARMCULTURE grow. Their commitment to local farmers is genuine. The disc plough I bought works perfectly season after season.",
    rating: 4,
  },
];

const Testimonials = () => (
  <section className="section-padding bg-background">
    <div className="container mx-auto">
      <Reveal>
        <div className="text-center mb-16">
          <p className="text-accent uppercase tracking-widest text-sm font-semibold mb-2">What Our Clients Say</p>
          <h2 className="section-title">Testimonials</h2>
          <div className="w-20 h-1 bg-accent mx-auto mt-4" />
        </div>
      </Reveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 100}>
            <div className="group p-7 rounded-2xl border border-border bg-card hover:shadow-xl hover:border-accent/30 transition-all duration-300 h-full">
              <Quote className="w-8 h-8 text-accent/30 mb-4" />
              <p className="text-muted-foreground leading-relaxed mb-6 italic">"{t.text}"</p>
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-4 h-4 ${idx < t.rating ? "text-accent fill-accent" : "text-border"}`}
                  />
                ))}
              </div>
              <div>
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
