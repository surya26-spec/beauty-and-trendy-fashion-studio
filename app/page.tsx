"use client";

import { useState } from "react";

const services = [
  {
    title: "Makeup Artistry",
    desc: "Professional makeup for weddings, events, photoshoots, and everyday glam.",
    icon: "💄",
  },
  {
    title: "Hair Styling",
    desc: "Cuts, coloring, blowouts, updos, and treatments by expert stylists.",
    icon: "💇‍♀️",
  },
  {
    title: "Skincare & Facials",
    desc: "Customized facials, peels, and treatments for radiant, healthy skin.",
    icon: "✨",
  },
  {
    title: "Nail Art",
    desc: "Manicure, pedicure, gel, acrylics, and custom nail designs.",
    icon: "💅",
  },
  {
    title: "Fashion Styling",
    desc: "Personal shopping, wardrobe curation, and runway-ready looks.",
    icon: "👗",
  },
  {
    title: "Lash & Brow",
    desc: "Extensions, lifts, tints, and shaping for stunning eyes.",
    icon: "👁️",
  },
];

const gallery = [
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80",
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80",
  "https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=600&q=80",
  "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&q=80",
  "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80",
  "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=600&q=80",
];

const testimonials = [
  {
    name: "Sarah M.",
    text: "Absolutely in love with my new look! The team at Look Beauty are true artists.",
    rating: 5,
  },
  {
    name: "Jessica K.",
    text: "Best makeup experience I've ever had. They made my wedding day perfect.",
    rating: 5,
  },
  {
    name: "Amanda L.",
    text: "The fashion styling service transformed my wardrobe. Highly recommend!",
    rating: 5,
  },
];

function Star() {
  return <span className="text-gold">★</span>;
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/90 backdrop-blur-md border-b border-rose-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
            <a href="#" className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-full bg-black flex items-center justify-center text-white text-xs font-bold tracking-tight">
              LB
            </span>
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-charcoal">
              Look
              <span className="font-light text-slate"> Beauty &amp; Trendy</span>
            </span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {["Home", "Services", "About", "Gallery", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm uppercase tracking-widest text-slate hover:text-rose transition-colors"
                >
                  {item}
                </a>
              )
            )}
            <a
              href="#contact"
              className="bg-rose text-white px-6 py-2.5 rounded-full text-sm uppercase tracking-wider hover:bg-rose-dark transition-colors"
            >
              Book Now
            </a>
          </div>
          <button
            className="md:hidden p-2 text-charcoal"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {open ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden bg-cream border-t border-rose-light px-4 py-4 space-y-3">
          {["Home", "Services", "About", "Gallery", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block text-sm uppercase tracking-widest text-slate hover:text-rose transition-colors"
                onClick={() => setOpen(false)}
              >
                {item}
              </a>
            )
          )}
          <a
            href="#contact"
            className="block text-center bg-rose text-white px-6 py-2.5 rounded-full text-sm uppercase tracking-wider"
            onClick={() => setOpen(false)}
          >
            Book Now
          </a>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1920&q=80)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-charcoal/50 to-charcoal/30" />
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="text-gold uppercase tracking-[0.3em] text-sm sm:text-base mb-6 font-medium">
          Welcome to
        </p>
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
          Look Beauty &amp;
          <br />
          <span className="text-gold">Trendy Fashion</span>
        </h1>
        <p className="text-white/80 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Where elegance meets edge. Expert beauty services and curated fashion
          styling to help you express your most confident self.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#services"
            className="bg-rose text-white px-8 sm:px-10 py-3.5 rounded-full text-sm uppercase tracking-wider font-medium hover:bg-rose-dark transition-all hover:shadow-lg hover:shadow-rose/25"
          >
            Explore Services
          </a>
          <a
            href="#gallery"
            className="border-2 border-white/40 text-white px-8 sm:px-10 py-3.5 rounded-full text-sm uppercase tracking-wider font-medium hover:bg-white hover:text-charcoal transition-all"
          >
            View Gallery
          </a>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-white/60"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-24 sm:py-32 bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-rose uppercase tracking-[0.2em] text-sm mb-4 font-medium">
            What We Offer
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-charcoal">
            Our Services
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
          <p className="text-slate mt-6 max-w-2xl mx-auto text-lg">
            From beauty treatments to fashion curation, we offer everything you
            need to look and feel your best.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((s, i) => (
            <div
              key={i}
              className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-rose-light/50"
            >
              <span className="text-4xl block mb-5">{s.icon}</span>
              <h3 className="text-xl font-bold text-charcoal mb-3">{s.title}</h3>
              <p className="text-slate leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80"
                alt="About Look Studio"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-rose text-white rounded-2xl p-6 sm:p-8 shadow-lg hidden sm:block">
              <p className="text-3xl sm:text-4xl font-bold">5+</p>
              <p className="text-sm uppercase tracking-wider mt-1">
                Years Experience
              </p>
            </div>
          </div>
          <div>
            <p className="text-rose uppercase tracking-[0.2em] text-sm mb-4 font-medium">
              About Us
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold text-charcoal mb-6">
              Where Beauty Meets{" "}
              <span className="text-gold">Fashion</span>
            </h2>
            <p className="text-slate text-lg leading-relaxed mb-6">
              At Look Beauty &amp; Trendy Fashion Studio, we believe beauty is
              a form of self-expression. Our team of expert stylists,
              makeup artists, and fashion consultants are dedicated to
              bringing your vision to life.
            </p>
            <p className="text-slate text-lg leading-relaxed mb-8">
              Whether you are preparing for a special occasion or simply want
              to refresh your everyday style, we provide personalized
              services in a warm, luxurious setting.
            </p>
            <div className="flex flex-wrap gap-8">
              {[
                { num: "500+", label: "Happy Clients" },
                { num: "50+", label: "Services" },
              ].map((stat, i) => (
                <div key={i}>
                  <p className="text-3xl font-bold text-rose">{stat.num}</p>
                  <p className="text-sm text-slate uppercase tracking-wider mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-rose-light/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-rose uppercase tracking-[0.2em] text-sm mb-4 font-medium">
            Our Work
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-charcoal">
            Gallery
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {gallery.map((src, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className="aspect-square rounded-xl overflow-hidden group relative"
            >
              <img
                src={src}
                alt={`Gallery ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-300 flex items-center justify-center">
                <span className="text-white text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  +
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
      {selected !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setSelected(null)}
        >
          <img
            src={gallery[selected]}
            alt={`Gallery ${selected + 1}`}
            className="max-w-full max-h-[90vh] rounded-2xl"
          />
        </div>
      )}
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-24 sm:py-32 bg-charcoal text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-gold uppercase tracking-[0.2em] text-sm mb-4 font-medium">
            Testimonials
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold">
            What Our Clients Say
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} />
                ))}
              </div>
              <p className="text-white/80 leading-relaxed mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <p className="font-bold text-gold">{t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32 bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <p className="text-rose uppercase tracking-[0.2em] text-sm mb-4 font-medium">
              Get in Touch
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold text-charcoal mb-6">
              Book Your{" "}
              <span className="text-gold">Appointment</span>
            </h2>
            <p className="text-slate text-lg leading-relaxed mb-8">
              Ready to transform your look? Reach out to us and let us create
              a personalized experience just for you.
            </p>
            <div className="space-y-5">
              {[
                {
                  label: "Address",
                  value: "123 Fashion Avenue, New York, NY 10001",
                },
                { label: "Phone", value: "+1 (555) 123-4567" },
                { label: "Email", value: "hello@lookstudio.com" },
                {
                  label: "Hours",
                  value: "Mon-Sat: 9AM - 8PM, Sun: 10AM - 5PM",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-rose-light flex items-center justify-center text-rose shrink-0">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d={
                          [
                            "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z",
                            "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
                            "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
                            "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
                          ][i]
                        }
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-slate uppercase tracking-wider">
                      {item.label}
                    </p>
                    <p className="text-charcoal font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-rose-light/50">
            <h3 className="text-2xl font-bold text-charcoal mb-6">
              Send a Message
            </h3>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full px-4 py-3 rounded-xl border border-slate/20 bg-cream focus:outline-none focus:ring-2 focus:ring-rose/30 focus:border-rose transition-colors"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-full px-4 py-3 rounded-xl border border-slate/20 bg-cream focus:outline-none focus:ring-2 focus:ring-rose/30 focus:border-rose transition-colors"
                />
              </div>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 rounded-xl border border-slate/20 bg-cream focus:outline-none focus:ring-2 focus:ring-rose/30 focus:border-rose transition-colors"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-4 py-3 rounded-xl border border-slate/20 bg-cream focus:outline-none focus:ring-2 focus:ring-rose/30 focus:border-rose transition-colors"
              />
              <select className="w-full px-4 py-3 rounded-xl border border-slate/20 bg-cream focus:outline-none focus:ring-2 focus:ring-rose/30 focus:border-rose transition-colors text-slate">
                <option value="">Select Service</option>
                {services.map((s, i) => (
                  <option key={i} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
              <textarea
                placeholder="Your Message"
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-slate/20 bg-cream focus:outline-none focus:ring-2 focus:ring-rose/30 focus:border-rose transition-colors resize-none"
              />
              <button
                type="submit"
                className="w-full bg-rose text-white py-3.5 rounded-xl text-sm uppercase tracking-wider font-medium hover:bg-rose-dark transition-all hover:shadow-lg hover:shadow-rose/25"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-charcoal text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-black text-xs font-bold tracking-tight">
                LB
              </span>
              <span className="text-xl font-bold">
                Look <span className="font-light text-white/60">Beauty &amp; Trendy</span>
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Where elegance meets edge. Premium beauty and fashion services
              for the modern individual.
            </p>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-wider text-sm mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-white/60">
              {["Home", "Services", "About", "Gallery", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="hover:text-rose transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-wider text-sm mb-4">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-white/60">
              {services.slice(0, 4).map((s, i) => (
                <li key={i}>
                  <a href="#services" className="hover:text-rose transition-colors">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-wider text-sm mb-4">
              Follow Us
            </h4>
            <div className="flex gap-3">
              {["IG", "FB", "YT", "PT"].map((label, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold hover:bg-rose transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center text-sm text-white/40">
          &copy; {new Date().getFullYear()} Look Beauty &amp; Trendy Fashion
          Studio. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
