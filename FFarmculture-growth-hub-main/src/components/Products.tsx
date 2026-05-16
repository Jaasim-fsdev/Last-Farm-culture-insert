import { useState } from "react";
import { Truck, Tractor, HardHat, Wrench, Droplets, Disc3 } from "lucide-react";
import imgTrailers from "@/assets/products/trailers.jpg";
import imgAgri from "@/assets/products/agri-trailers.jpg";
import imgConstruction from "@/assets/products/construction.jpg";
import imgSpecial from "@/assets/products/special.jpg";
import imgWater from "@/assets/products/water-tanker.jpg";
import imgPlough from "@/assets/products/plough.jpg";
import { Reveal } from "@/hooks/useScrollReveal";

interface ProductCategory {
  id: string;
  title: string;
  icon: React.ElementType;
  image: string;
  items: string[];
}

const categories: ProductCategory[] = [
  {
    id: "trailers",
    title: "Tractor Trailers",
    icon: Truck,
    image: imgTrailers,
    items: ["Single Axle Trailer", "Double Axle (Tandem) Trailer", "Multi-Axle Trailer", "Box Type Trailer", "Flatbed Trailer", "Cage Trailer"],
  },
  {
    id: "agri",
    title: "Agricultural Trailers",
    icon: Tractor,
    image: imgAgri,
    items: ["Standard Farm Trailer", "High Side Trailer", "Low Bed Trailer"],
  },
  {
    id: "construction",
    title: "Construction Trailers",
    icon: HardHat,
    image: imgConstruction,
    items: ["Tipper Trailer", "Flatbed Trailer", "Water Tanker Trailer"],
  },
  {
    id: "special",
    title: "Special Purpose Trailers",
    icon: Wrench,
    image: imgSpecial,
    items: ["Fuel Bowser Trailer", "Silage Trailer", "Dump Cart (Mini Trailer)", "Bitumen Sprayer Trailer", "Garbage Collection Trailer"],
  },
  {
    id: "water",
    title: "Water Tankers",
    icon: Droplets,
    image: imgWater,
    items: ["Agricultural Water Tanker", "Construction Water Tanker", "Drinking Water Tanker", "Firefighting Tanker (Tractor Mounted)"],
  },
  {
    id: "plough",
    title: "Plough & Cultivators",
    icon: Disc3,
    image: imgPlough,
    items: [
      "Mouldboard Plough (MB Plough)", "Disc Plough", "Reversible (Turn-Wrest) Plough",
      "Chisel Plough", "Subsoiler", "Ridge Plough",
      "Rigid Type Cultivator", "Spring Loaded Cultivator", "Heavy Duty Cultivator", "Duck Foot Cultivator",
    ],
  },
];

const Products = () => {
  const [active, setActive] = useState("trailers");
  const current = categories.find((c) => c.id === active)!;

  return (
    <section id="products" className="section-padding bg-muted/50">
      <div className="container mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <p className="text-accent uppercase tracking-widest text-sm font-semibold mb-2">What We Offer</p>
            <h2 className="section-title">Our Products</h2>
            <div className="w-20 h-1 bg-accent mx-auto mt-4" />
            <p className="section-subtitle mt-4">
              Comprehensive range of agricultural implements and attachments engineered for performance and durability.
            </p>
          </div>
        </Reveal>

        {/* Category Tabs */}
        <Reveal>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                  active === cat.id
                    ? "bg-primary text-primary-foreground shadow-lg scale-105"
                    : "bg-card text-muted-foreground border border-border hover:border-accent/40 hover:text-foreground"
                }`}
              >
                <cat.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{cat.title}</span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* Category image banner */}
        <Reveal>
          <div className="mb-10 rounded-2xl overflow-hidden shadow-xl relative bg-gradient-to-br from-primary/90 to-green-dark grid md:grid-cols-2 gap-0 group">
            <div className="relative h-64 md:h-80 overflow-hidden bg-white/5">
              <img
                src={current.image}
                alt={`${current.title} - FARMCULTURE agricultural equipment`}
                loading="lazy"
                width={800}
                height={600}
                className="w-full h-full object-contain p-4 transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-center p-8 md:p-12 text-center md:text-left">
              <div>
                <current.icon className="w-12 h-12 text-gold mx-auto md:mx-0 mb-3" />
                <h3 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground">{current.title}</h3>
                <p className="text-primary-foreground/80 mt-2 text-sm md:text-base">
                  Engineered for performance, built to last.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {current.items.map((item, i) => (
            <Reveal key={item} delay={i * 60}>
              <div className="group p-6 rounded-xl bg-card border border-border hover:border-accent/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full">
                <div className="w-12 h-12 mb-4 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <current.icon className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">{item}</h4>
                <p className="text-sm text-muted-foreground mt-1">Premium quality • Built to last</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
