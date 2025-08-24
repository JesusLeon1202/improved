'use client';
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Home, Phone, Mail, ShieldCheck, Handshake, ArrowRight, DollarSign, Megaphone, Crown } from "lucide-react";

export default function Site() {
  useEffect(() => {
    const phoneEl = document.querySelector('[data-testid="company-phone"]');
    const text = phoneEl?.textContent || "";
    const hasStdHyphen = text.includes("(904) 822-3905");
    const hasNbHyphen = text.includes("(904) 822-3905");
    console.assert(hasStdHyphen || hasNbHyphen, "Phone number not rendered correctly");
    const telLink = phoneEl?.querySelector('a[href^="tel:+1904"]') as HTMLAnchorElement | null;
    console.assert(!!telLink, "Phone number is not a click-to-call tel: link");
    const services = document.querySelectorAll('[data-testid="service-card"]');
    console.assert(services.length === 3, `Expected 3 service cards, got ${services.length}`);
  }, []);

  return (
    <div className="min-h-screen bg-sky-50 text-gray-900">
      {/* Top bar */}
      <header className="bg-white/80 backdrop-blur sticky top-0 z-40 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold">
            <img src="/logo.png" alt="JaxCor Properties logo" className="h-8 w-auto" />
            <span>JaxCor Properties LLC</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#about" className="hover:text-sky-700">About</a>
            <a href="#services" className="hover:text-sky-700">Services</a>
            <a href="#process" className="hover:text-sky-700">How It Works</a>
            <a href="#testimonials" className="hover:text-sky-700">Reviews</a>
            <a href="#contact" className="hover:text-sky-700">Contact</a>
          </nav>
          <a href="#contact" className="inline-flex items-center rounded-2xl bg-sky-600 text-white text-sm px-4 py-2 shadow-sm hover:bg-sky-700">
            Get an Offer
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(125,211,252,0.18),transparent_60%)]" />
        <div className="max-w-6xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6}}>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Florida Real Estate Solutions—Fast, Fair, and Friendly
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              We help homeowners sell quickly and investors find great deals across Florida. No repairs, no fees, no pressure.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-2xl bg-sky-600 text-white px-5 py-3 hover:bg-sky-700">
                Request an Offer <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#services" className="inline-flex items-center gap-2 rounded-2xl bg-white text-sky-700 border border-sky-200 px-5 py-3 hover:bg-sky-50">
                See Services
              </a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-sky-600"/> No obligation offers</div>
              <div className="flex items-center gap-2"><Handshake className="w-4 h-4 text-sky-600"/> Close on your timeline</div>
            </div>
          </motion.div>
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6, delay:0.1}} className="bg-white rounded-3xl shadow p-6 border border-gray-100">
            <LeadForm />
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold">About JaxCor Properties</h2>
            <p className="mt-4 text-gray-600">
              JaxCor Properties LLC is a Florida-based real estate company focused on creating custom solutions for sellers and buyers. We specialize in off-market acquisitions, quick cash offers, and streamlined closings.
            </p>
            <ul className="mt-6 space-y-3 text-gray-700">
              <li className="flex gap-3"><span className="text-sky-600">•</span> Direct, no-middleman offers</li>
              <li className="flex gap-3"><span className="text-sky-600">•</span> Transparent process and fair pricing</li>
              <li className="flex gap-3"><span className="text-sky-600">•</span> Respect for your time—no pressure</li>
            </ul>
          </div>
          <div className="bg-gray-100 rounded-3xl p-8">
            <img alt="Suburban family home" className="rounded-2xl shadow" src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1600&auto=format&fit=crop" />
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold">What We Do</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <ServiceCard icon={<DollarSign className="w-5 h-5"/>} title="Cash Offer" desc="Get a fast, fair, as-is cash offer in 24–48 hours. You pick the closing date; we cover typical seller costs." />
            <ServiceCard icon={<Megaphone className="w-5 h-5"/>} title="List Your Home" desc="Full-service listing with pro photos, marketing, and negotiation to maximize your sale price." />
            <ServiceCard icon={<Crown className="w-5 h-5"/>} title="Premium Program" desc="Concierge prep, light repairs/staging funded up front, then list or sell for top value—no hassle." />
            </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="bg-white">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold">How It Works</h2>
          <ol className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              {step: "1", title: "Tell us about the property", text: "Share basic details via the form or a quick call."},
              {step: "2", title: "Receive a fair offer", text: "We review comps and present options with no pressure."},
              {step: "3", title: "Close on your timeline", text: "Pick the date. Cash or creative—whatever fits best."},
            ].map((s) => (
              <li key={s.step} className="rounded-3xl border border-gray-200 p-6 bg-gray-50">
                <div className="text-sky-700 font-semibold">Step {s.step}</div>
                <div className="mt-2 font-semibold text-lg">{s.title}</div>
                <p className="mt-2 text-gray-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold">What Clients Say</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              {quote:"Smooth, fast closing and great communication.", name:"A. Martinez"},
              {quote:"They bought my house as-is—no repairs. Fair price.", name:"S. Johnson"},
              {quote:"Professional and transparent from start to finish.", name:"K. Lee"},
            ].map((t, i) => (
              <blockquote key={i} className="rounded-3xl bg-white border border-gray-200 p-6">
                <p className="text-gray-700">“{t.quote}”</p>
                <div className="mt-4 text-sm text-gray-500">— {t.name}</div>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-white">
        <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-3xl font-bold">Contact Us</h2>
            <p className="mt-4 text-gray-600">Have a property to sell or want to join our buyers list? Send a message and we’ll reach out shortly.</p>
            <div className="mt-6 space-y-3 text-gray-700">
              <div className="flex items-center gap-3" data-testid="company-phone"><Phone className="w-4 h-4 text-sky-600"/> <a href="tel:+19048223905">(904) 822-3905</a></div>
              <div className="flex items-center gap-3"><Mail className="w-4 h-4 text-sky-600"/> <span>info@jaxcorproperties.com</span></div>
            </div>
          </div>
          <div className="bg-gray-50 rounded-3xl p-6 border border-gray-200">
            <LeadForm compact />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 font-semibold text-white"><img src="/logo.png" alt="JaxCor Properties logo" className="h-6 w-auto" />JaxCor Properties LLC</div>
            <p className="mt-4 text-sm text-gray-400">Creating win-win real estate solutions across Florida.</p>
          </div>
          <div>
            <div className="font-semibold text-white">Company</div>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="#about" className="hover:text-white">About</a></li>
              <li><a href="#services" className="hover:text-white">Services</a></li>
              <li><a href="#process" className="hover:text-white">How It Works</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-white">Legal</div>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="#privacy" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-white">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-white">SMS Notice</div>
            <p className="mt-3 text-sm text-gray-400">
              JaxCor Properties LLC: Reply STOP to unsubscribe. Msg & data rates may apply. Up to 4 msgs/month. Consent not required to buy. For help, reply HELP.
            </p>
          </div>
        </div>
        <div className="border-t border-gray-800">
          <div className="max-w-6xl mx-auto px-4 py-6 text-xs text-gray-500">
            © {new Date().getFullYear()} JaxCor Properties LLC. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Policy Sections */}
      <section id="privacy" className="bg-white border-t border-gray-200">
        <div className="max-w-3xl mx-auto px-4 py-14">
          <h2 className="text-2xl font-bold">Privacy Policy</h2>
          <p className="mt-4 text-gray-700">
            At JaxCor Properties LLC, we respect your privacy and are committed to protecting your personal information.
          </p>
          <h3 className="mt-6 font-semibold">Information We Collect</h3>
          <p className="mt-2 text-gray-700">Name, phone number, email, and details you provide via calls, forms, or text interactions.</p>
          <h3 className="mt-6 font-semibold">How We Use Your Information</h3>
          <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
            <li>Communicate about properties and services</li>
            <li>Send updates, reminders, and follow-ups you request</li>
            <li>Provide customer support</li>
          </ul>
          <h3 className="mt-6 font-semibold">Sharing of Information</h3>
          <p className="mt-2 text-gray-700">We do not sell, trade, or rent your personal information to third parties. Data is used internally to serve you better.</p>
          <h3 className="mt-6 font-semibold">Text Messaging (SMS/MMS)</h3>
          <p className="mt-2 text-gray-700">By providing your number, you consent to receive texts from JaxCor Properties LLC. Message frequency may vary. Standard message and data rates may apply. Reply STOP to opt out at any time or HELP for help.</p>
          <h3 className="mt-6 font-semibold">Your Rights</h3>
          <p className="mt-2 text-gray-700">Request to update or remove your information at any time by contacting us at info@jaxcorproperties.com.</p>
          <h3 className="mt-6 font-semibold">Contact</h3>
          <p className="mt-2 text-gray-700">Email: info@jaxcorproperties.com · Phone: <a href="tel:+19048223905">(904) 822-3905</a></p>
        </div>
      </section>

      <section id="terms" className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-3xl mx-auto px-4 py-14">
          <h2 className="text-2xl font-bold">Terms of Service</h2>
          <p className="mt-4 text-gray-700">By using our website and communicating with us, you agree to these terms. We provide property information for general purposes and do not guarantee outcomes. All offers are subject to inspection and due diligence. Florida law governs these terms.</p>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="rounded-3xl bg-white border border-gray-200 p-6" data-testid="service-card">
      <div className="flex items-center justify-between">
        <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center">{icon}</div>
      </div>
      <div className="mt-4 font-semibold text-lg">{title}</div>
      <p className="mt-2 text-gray-600">{desc}</p>
    </div>
  );
}

function LeadForm({ compact }: { compact?: boolean }) {
  return (
    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input className="w-full rounded-2xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="First name" />
        <input className="w-full rounded-2xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="Last name" />
      </div>
      <input className="w-full rounded-2xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="Phone number" />
      <input className="w-full rounded-2xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="Email (optional)" />
      {!compact && (
        <input className="w-full rounded-2xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="Property address" />
      )}
      <textarea className="w-full rounded-2xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="Tell us about your situation" rows={compact ? 3 : 4} />
      <label className="flex items-start gap-3 text-sm text-gray-600">
        <input type="checkbox" defaultChecked className="mt-1 w-4 h-4 rounded border-gray-300" />
        <span>
          I agree to receive texts and calls from JaxCor Properties LLC regarding my inquiry. Msg & data rates may apply. Reply STOP to opt out. See <a href="#privacy" className="text-sky-700 underline">Privacy Policy</a>.
        </span>
      </label>
      <button type="submit" className="w-full rounded-2xl bg-sky-600 text-white px-4 py-3 font-medium hover:bg-sky-700">Submit</button>
      <p className="text-xs text-gray-500">We respect your time and privacy. No spam. Low-volume, useful updates only.</p>
    </form>
  );
}
