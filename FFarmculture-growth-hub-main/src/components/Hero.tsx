import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => (
  <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <img
      src={heroBg}
      alt="Agricultural field with tractor"
      className="absolute inset-0 w-full h-full object-cover"
      width={1920}
      height={1080}
    />
    <div className="absolute inset-0 bg-green-dark/70" />

    <div className="relative z-10 container mx-auto px-4 text-center">
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-primary-foreground mb-4 animate-fade-in-up">
        FARMCULTURE
      </h1>
      <p className="text-gold text-lg md:text-2xl tracking-[0.3em] uppercase mb-6 animate-fade-in-up animation-delay-200 font-medium">
        Attachments & Implements
      </p>
      <p className="text-primary-foreground/80 text-base md:text-lg max-w-2xl mx-auto mb-10 animate-fade-in-up animation-delay-400 leading-relaxed">
        Leading manufacturer of advanced tiller blades and agricultural implements,
        committed to enhancing farming efficiency and productivity worldwide.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-600">
        <a
          href="#products"
          className="inline-block px-8 py-4 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-gold-light transition-all duration-300 hover:scale-105 uppercase tracking-wider text-sm"
        >
          Explore Products
        </a>
        <a
          href="#contact"
          className="inline-block px-8 py-4 border-2 border-primary-foreground/40 text-primary-foreground font-semibold rounded-lg hover:bg-primary-foreground/10 transition-all duration-300 hover:scale-105 uppercase tracking-wider text-sm"
        >
          Contact Us
        </a>
      </div>
    </div>

    {/* Scroll indicator */}
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
      <div className="w-6 h-10 border-2 border-primary-foreground/40 rounded-full flex justify-center pt-2">
        <div className="w-1.5 h-3 bg-gold rounded-full" />
      </div>
    </div>
  </section>
);

export default Hero;
