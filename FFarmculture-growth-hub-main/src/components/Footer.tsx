import logo from "@/assets/logo.jpeg";

const Footer = () => (
  <footer className="bg-gradient-primary text-primary-foreground">
    <div className="container mx-auto px-4 py-16">
      <div className="grid md:grid-cols-3 gap-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={logo} alt="FARMCULTURE" className="h-12 w-12 rounded-full object-cover" />
            <div>
              <span className="font-serif font-bold text-xl">FARMCULTURE</span>
              <span className="block text-xs text-gold tracking-widest uppercase">Attachments & Implements</span>
            </div>
          </div>
          <p className="text-primary-foreground/70 leading-relaxed text-sm">
            Leading manufacturer of advanced tiller blades and agricultural implements, committed to enhancing farming efficiency worldwide.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-gold mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
          <ul className="space-y-2">
            {["Home", "About", "Products", "Infrastructure", "Global Presence", "Contact"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase().replace(/ /g, "-").replace("global-presence", "global")}`} className="text-primary-foreground/70 hover:text-gold transition-colors text-sm">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-gold mb-4 uppercase tracking-wider text-sm">Contact Info</h4>
          <div className="space-y-3 text-sm text-primary-foreground/70">
            <p>Devakottai, Sivagangai District, Tamil Nadu, India</p>
            <p>
              <a href="tel:+919486432135" className="hover:text-gold transition-colors">
                +91 94864 32135
              </a>
            </p>
            <p>
              <a href="mailto:farmcultureattachmentsimplemen@gmail.com" className="hover:text-gold transition-colors break-all">
                farmcultureattachmentsimplemen@gmail.com
              </a>
            </p>
          </div>
          {/* Social icons */}
          <div className="flex gap-3 mt-6">
            {["facebook", "instagram", "linkedin", "youtube"].map((s) => (
              <a
                key={s}
                href="#"
                className="w-9 h-9 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/60 hover:bg-gold hover:border-gold hover:text-accent-foreground transition-all text-xs uppercase font-bold"
                aria-label={s}
              >
                {s[0].toUpperCase()}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>

    <div className="border-t border-primary-foreground/10 py-6">
      <p className="text-center text-primary-foreground/50 text-sm">
        © {new Date().getFullYear()} FARMCULTURE. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
