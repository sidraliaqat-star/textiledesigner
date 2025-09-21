"use client";

import Image from "next/image";

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 text-slate-900">
      {/* Navbar */}
      <nav className="container mx-auto flex justify-between items-center py-6">
        <h1 className="text-2xl font-bold text-indigo-700">
          Sidra — Textile Designer
        </h1>
        <div className="flex gap-6 text-sm">
          <a href="#about">About</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto grid md:grid-cols-2 gap-8 items-center py-16">
        <div>
          <h2 className="text-4xl font-extrabold leading-tight text-indigo-800">
            Weaving Creativity into{" "}
            <span className="text-pink-600">Textile Designs</span>
          </h2>
          <p className="mt-4 text-slate-600">
            I’m Sidra, a passionate textile designer creating unique fabrics and
            patterns that blend tradition with innovation.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href="#portfolio"
              className="px-4 py-2 rounded bg-indigo-700 text-white text-sm"
            >
              View Portfolio
            </a>
            <a
              href="#contact"
              className="px-4 py-2 rounded border text-sm text-indigo-700"
            >
              Contact Me
            </a>
          </div>
        </div>
        <div>
          <Image
            src="/images/hero-textile.jpg"
            alt="Textile Designs"
            width={600}
            height={400}
            className="rounded-xl shadow"
          />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-16 text-center">
        <h3 className="text-2xl font-bold mb-4 text-indigo-700">About Me</h3>
        <p className="text-slate-600 max-w-2xl mx-auto">
          As a textile designer, I specialize in designing prints, weaves, and
          embroidery that tell stories through fabrics. My work focuses on
          sustainable materials and innovative aesthetics.
        </p>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="container mx-auto py-16">
        <h3 className="text-2xl font-bold mb-8 text-indigo-700 text-center">
          My Portfolio
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          <Image
            src="/images/portfolio1.jpg"
            alt="Design 1"
            width={400}
            height={400}
            className="rounded-lg shadow"
          />
          <Image
            src="/images/portfolio2.jpg"
            alt="Design 2"
            width={400}
            height={400}
            className="rounded-lg shadow"
          />
          <Image
            src="/images/portfolio3.jpg"
            alt="Design 3"
            width={400}
            height={400}
            className="rounded-lg shadow"
          />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="container mx-auto py-16">
        <h3 className="text-2xl font-bold mb-8 text-indigo-700 text-center">
          Services
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-lg shadow text-center">
            <h4 className="font-semibold mb-2">Custom Fabric Design</h4>
            <p className="text-sm text-slate-600">
              Exclusive fabric patterns tailored to your needs.
            </p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow text-center">
            <h4 className="font-semibold mb-2">Print & Embroidery</h4>
            <p className="text-sm text-slate-600">
              Modern and traditional textile prints with fine detailing.
            </p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow text-center">
            <h4 className="font-semibold mb-2">Sustainable Design</h4>
            <p className="text-sm text-slate-600">
              Eco-friendly textiles created with sustainable materials.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-16 text-center">
        <h3 className="text-2xl font-bold mb-4 text-indigo-700">Get in Touch</h3>
        <form className="grid gap-4 max-w-md mx-auto">
          <input
            type="text"
            placeholder="Your Name"
            className="border p-2 rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="border p-2 rounded"
          />
          <textarea
            placeholder="Your Message"
            className="border p-2 rounded"
            rows={4}
          />
          <button
            type="submit"
            className="px-4 py-2 bg-indigo-700 text-white rounded"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-6 mt-12 text-center text-sm text-slate-600">
        © {new Date().getFullYear()} Sidra — Textile Designer. All rights
        reserved.
      </footer>
    </main>
  );
}
