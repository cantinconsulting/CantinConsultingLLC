import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Phone, Mail, MapPin, FileText, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// === Cantin Consulting, LLC — High-Visibility Site with PDF & Logo ===
// Brand: Gradient theme (amber → orange → pink) + company logo

const services = [
  {
    title: "Management Consulting",
    body: "Providing strategy development, organizational design, and tailored solutions to drive organizational efficiency.",
  },
  {
    title: "Program & Project Management",
    body: "Delivering oversight and leadership to ensure mission success on complex, high-stakes initiatives.",
  },
  {
    title: "Data Analysis & Business Intelligence",
    body: "Transforming data into actionable insights for decision-makers across government and commercial sectors.",
  },
];

const competencies = [
  "Strategic planning and execution",
  "Organizational change management",
  "Stakeholder engagement and facilitation",
  "Business process improvement",
  "Data analytics and performance measurement",
];

export default function CantinConsultingSite() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Topbar */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/70 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 group">
            <img src="/Cantin Consulting square logo.png" alt="Cantin Consulting Logo" className="h-8 w-8 rounded-xl" />
            <span className="font-semibold tracking-wide group-hover:opacity-90 transition-opacity">
              Cantin Consulting, LLC
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="opacity-80 hover:opacity-100">Services</a>
            <a href="#approach" className="opacity-80 hover:opacity-100">Competencies</a>
            <a href="#about" className="opacity-80 hover:opacity-100">About</a>
            <a href="#contact" className="opacity-80 hover:opacity-100">Contact</a>
            <Button asChild size="sm" className="rounded-2xl">
              <a href="#contact">Schedule a Call</a>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(60%_40%_at_50%_0%,rgba(253,186,116,0.25),transparent),radial-gradient(60%_40%_at_0%_100%,rgba(236,72,153,0.2),transparent),radial-gradient(60%_40%_at_100%_100%,rgba(59,130,246,0.2),transparent)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs uppercase tracking-widest">
              <Sparkles className="h-3.5 w-3.5" /> Trusted Government & Commercial Partner
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
              Transforming <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-pink-500 bg-clip-text text-transparent">strategy</span> into measurable outcomes.
            </h1>
            <p className="mt-5 text-lg text-white/80 max-w-2xl">
              Cantin Consulting, LLC provides tailored management consulting, program leadership, and data-driven insights to help organizations succeed.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button size="lg" className="rounded-2xl" asChild>
                <a href="#contact" className="flex items-center gap-2">
                  Let's Talk <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-2xl border-white/20 hover:bg-white/10" asChild>
                <a href="#capability-statement" className="flex items-center gap-2">
                  Capability Statement <FileText className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((f, i) => (
              <Card key={i} className="bg-white/5 border-white/10 rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-white">{f.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/80">{f.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Core Competencies */}
      <section id="approach" className="py-16 md:py-20 border-t border-white/10 bg-gradient-to-b from-black/20 to-black/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold">Core Competencies</h2>
          <ul className="mt-6 space-y-3">
            {competencies.map((p, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 text-emerald-400" />
                <span className="text-white/85">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Capability Statement / PDF Embed */}
      <section id="capability-statement" className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Capability Statement</h2>
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div>
              <p className="mt-4 text-white/80">
                Download or view our official capability statement to learn more about our experience, NAICS codes, and certifications.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="outline" className="rounded-2xl border-white/20 hover:bg-white/10" asChild>
                  <a href="/Cantin Consulting's capability statement.pdf" download className="flex items-center gap-2">
                    Download PDF <FileText className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
              <div className="aspect-[16/10] w-full">
                <iframe
                  title="Cantin Consulting Capability Statement"
                  src="/Cantin Consulting's capability statement.pdf#toolbar=0&navpanes=0"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 md:py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-5 gap-8 items-start">
          <div className="md:col-span-3">
            <h2 className="text-2xl sm:text-3xl font-bold">About Cantin Consulting, LLC</h2>
            <p className="mt-4 text-white/80">
              Cantin Consulting, LLC is a management consulting firm specializing in strategy, program management, and data-driven solutions. We partner with government and commercial organizations to deliver measurable results.
            </p>
          </div>
          <Card className="md:col-span-2 bg-white/5 border-white/10 rounded-2xl">
            <CardHeader>
              <CardTitle className="text-white">Fast Facts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-white/85 text-sm">
              <p><strong>Entity:</strong> Cantin Consulting, LLC</p>
              <p><strong>Location:</strong> United States</p>
              <p><strong>NAICS:</strong> 541611 (Administrative Management & General Management Consulting), 541618 (Other Management Consulting)</p>
              <p><strong>Certifications:</strong> SBA Small Business</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 md:py-24 bg-gradient-to-t from-black/40 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="md:col-span-2 bg-white/5 border-white/10 rounded-2xl">
              <CardHeader>
                <CardTitle className="text-white">Let’s get you results</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="grid sm:grid-cols-2 gap-4" onSubmit={(e) => e.preventDefault()}>
                  <input className="col-span-1 bg-white/10 border border-white/15 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-white/30" placeholder="Your name" required />
                  <input className="col-span-1 bg-white/10 border border-white/15 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-white/30" placeholder="Email" type="email" required />
                  <input className="col-span-2 bg-white/10 border border-white/15 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-white/30" placeholder="Company" />
                  <textarea className="col-span-2 min-h-[120px] bg-white/10 border border-white/15 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-white/30" placeholder="What challenge are you trying to solve?" />
                  <div className="col-span-2 flex items-center justify-between">
                    <p className="text-xs text-white/60">By submitting, you agree to our respectful contact policy.</p>
                    <Button className="rounded-2xl" type="submit">Send</Button>
                  </div>
                </form>
              </CardContent>
            </Card>
            <div className="space-y-3">
              <Card className="bg-white/5 border-white/10 rounded-2xl">
                <CardContent className="p-5 space-y-2">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5" />
                    <a href="tel:+12025550123" className="opacity-85 hover:opacity-100">(202) 555-0123</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5" />
                    <a href="mailto:info@cantinconsulting.com" className="opacity-85 hover:opacity-100">info@cantinconsulting.com</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5" />
                    <span className="opacity-85">United States</span>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white/5 border-white/10 rounded-2xl">
                <CardContent className="p-5 text-sm text-white/70">
                  Prefer Calendly or Teams? Plug your link here. The CTA buttons above can deep-link to your scheduler.
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-sm text-white/60">
        <p>© {new Date().getFullYear()} Cantin Consulting, LLC. All rights reserved.</p>
      </footer>
    </div>
  );
}
