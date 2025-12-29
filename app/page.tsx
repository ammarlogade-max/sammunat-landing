"use client";

import { useState } from "react";

export default function Home() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  return (
    <main className="bg-[#0f1729] text-gray-200 scroll-smooth">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur bg-[#0f1729]/95 border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent">
            Sammunat
          </h1>
          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#services" className="hover:text-purple-300">Services</a>
            <a href="#about" className="hover:text-purple-300">About</a>
            <a href="#faq" className="hover:text-purple-300">FAQ</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex items-center justify-center text-center px-6 bg-gradient-to-br from-[#0f1729] to-[#1a1f35] relative overflow-hidden">
        <div className="max-w-3xl z-10 animate-fadeIn">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent">
            Transform Your <br /> Digital Future
          </h1>
          <p className="text-gray-300 mb-10">
            Cutting-edge web development, video editing, and AI-powered solutions
            to elevate your business worldwide.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#about" className="px-8 py-3 bg-purple-600 rounded-lg font-semibold hover:bg-purple-400 transition">
              Explore Now
            </a>
            <a href="#services" className="px-8 py-3 border border-purple-600 rounded-lg font-semibold hover:bg-purple-600 transition">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20 px-6 bg-[#1a1f35]">
        <h2 className="text-3xl font-extrabold text-center mb-4">Our Services</h2>
        <p className="text-center text-gray-400 mb-14">
          Comprehensive digital solutions powered by AI.
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            ["🌐", "Web Development", "Modern websites using Next.js & React."],
            ["🎥", "Video Editing", "Professional marketing & promo videos."],
            ["📱", "Digital Marketing", "AI-powered growth strategies."],
            ["🤖", "AI Solutions", "Automation & intelligent systems."],
            ["⭐", "Expert Team", "Skilled developers & designers."],
            ["🚀", "Innovation First", "Future-ready technologies."],
          ].map(([icon, title, desc], i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-[#262d42] to-[#1f2638] p-8 rounded-xl border border-purple-500/20 hover:border-purple-500 hover:-translate-y-2 transition"
            >
              <div className="text-3xl mb-4">{icon}</div>
              <h3 className="text-xl font-bold mb-2">{title}</h3>
              <p className="text-gray-400 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section id="about" className="py-20 px-6 bg-[#0f1729]">
        <h2 className="text-3xl font-extrabold text-center mb-4">
          Why Choose Sammunat?
        </h2>
        <p className="text-center text-gray-400 mb-14">
          Client-focused, AI-driven digital transformation.
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            ["💡", "AI Powered", "Smarter development & automation."],
            ["🎯", "End-to-End", "From idea to deployment."],
            ["✓", "Proven Results", "Trusted by global clients."],
          ].map(([icon, title, desc], i) => (
            <div
              key={i}
              className={`p-8 rounded-xl border text-center ${
                i === 1
                  ? "border-purple-500 bg-purple-500/10 scale-105"
                  : "border-purple-500/20 bg-[#262d42]"
              }`}
            >
              <div className="text-3xl mb-4">{icon}</div>
              <h3 className="font-bold text-xl mb-3">{title}</h3>
              <p className="text-gray-400 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-6 bg-[#1a1f35]">
        <h2 className="text-3xl font-extrabold text-center mb-12">
          Frequently Asked Questions
        </h2>

        <div className="max-w-3xl mx-auto space-y-4">
          {[
            ["What makes Sammunat different?", "We combine AI with creative engineering for future-proof solutions."],
            ["Project timeline?", "Landing pages: 2–3 weeks. Full apps: 2–4 months."],
            ["Post-launch support?", "Yes, we provide ongoing maintenance and updates."],
            ["AI integration?", "We integrate chatbots, automation & analytics."],
          ].map(([q, a], i) => (
            <div key={i} className="border border-purple-500/20 rounded-lg overflow-hidden">
              <button
                onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
                className="w-full flex justify-between items-center px-6 py-4 font-semibold hover:bg-purple-500/10"
              >
                {q}
                <span className={`transition ${openFAQ === i ? "rotate-180" : ""}`}>▼</span>
              </button>
              {openFAQ === i && (
                <p className="px-6 py-4 text-gray-400 bg-black/20">{a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center bg-gradient-to-br from-[#0f1729] to-[#1a1f35]">
        <h2 className="text-3xl font-extrabold mb-4">
          Ready to Transform Your Digital Future?
        </h2>
        <p className="text-gray-400 mb-10 max-w-xl mx-auto">
          Partner with Sammunat to accelerate innovation and growth.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="px-8 py-3 bg-purple-600 rounded-lg font-semibold hover:bg-purple-400 transition">
            Start Your Project
          </button>
          <button className="px-8 py-3 border border-purple-600 rounded-lg font-semibold hover:bg-purple-600 transition">
            Schedule Consultation
          </button>
        </div>

        <p className="text-xs text-gray-500 mt-8 italic">
          This landing page is created as part of an internship assignment.
        </p>
      </section>

    </main>
  );
}
