import { useState } from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { Reveal } from "@/hooks/useScrollReveal";

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `*New Enquiry from FARMCULTURE Website*\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Message:* ${form.message}`
    );
    window.open(`https://wa.me/919486432135?text=${message}`, "_blank");
  };

  return (
    <section id="contact" className="section-padding bg-muted/50">
      <div className="container mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <p className="text-accent uppercase tracking-widest text-sm font-semibold mb-2">Get In Touch</p>
            <h2 className="section-title">Contact Us</h2>
            <div className="w-20 h-1 bg-accent mx-auto mt-4" />
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <Reveal>
          <div className="bg-card p-8 md:p-10 rounded-2xl border border-border shadow-lg">
            <h3 className="font-serif text-2xl font-bold text-foreground mb-6">Send us a message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Full Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
                  placeholder="+91 94864 32135"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Message</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all resize-none"
                  placeholder="How can we help you?"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-green-light transition-colors flex items-center justify-center gap-2 uppercase tracking-wider text-sm"
              >
                <Send className="w-4 h-4" />
                Send via WhatsApp
              </button>
            </form>
          </div>
          </Reveal>

          {/* Info + Map */}
          <Reveal delay={150}>
          <div className="space-y-8">
            <div className="space-y-5">
              {[
                { icon: MapPin, label: "Address", value: "Devakottai, Sivagangai District, Tamil Nadu, India" },
                { icon: Phone, label: "Phone", value: "+91 94864 32135" },
                { icon: Mail, label: "Email", value: "farmcultureattachmentsimplemen@gmail.com" },
              ].map((c) => (
                <div key={c.label} className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border">
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-accent/10 flex items-center justify-center">
                    <c.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{c.label}</p>
                    <p className="font-medium text-foreground">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl overflow-hidden border border-border shadow-lg h-64 md:h-80">
              <iframe
                title="FARMCULTURE Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62889.72!2d78.82!3d9.95!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00cf5c6a14b1a7%3A0x7c4b67c2a2a3a3b5!2sDevakottai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1680000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
