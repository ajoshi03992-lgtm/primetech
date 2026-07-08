"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
} from "lucide-react";

export default function ContactPage() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Website Development");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const whatsappMessage = `*New Enquiry - PrimeTech Website*

👤 Name: ${name}

📧 Email: ${email}

📱 Phone: ${phone}

💼 Service: ${service}

📝 Project Details:
${message}`;

    window.open(
      `https://wa.me/919209348807?text=${encodeURIComponent(
        whatsappMessage
      )}`,
      "_blank"  
    );
  };

  return (
    <main className="text-white">

      {/* HERO */}

      <section
        className="relative min-h-[90vh] md:min-h-screen flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.78),rgba(0,0,0,.88)),url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2000')",
        }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full">

          <p className="uppercase tracking-[8px] text-yellow-400 font-semibold">
            Contact PrimeTech
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mt-6 md:mt-8 leading-tight">
            Let's Build
            <br />
            <span className="text-yellow-400">
              Something Amazing
            </span>
          </h1>

          <p className="max-w-3xl text-base sm:text-lg md:text-xl text-gray-300 mt-8 leading-7 md:leading-9">
            Ready to grow your business? Contact our team for websites,
            branding, SEO, restaurant growth, automation and digital
            solutions.
          </p>

        </div>
      </section>

      {/* CONTACT */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* LEFT */}

          <div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black">
              Get In Touch
            </h2>

            <p className="text-gray-400 mt-6 leading-8">
              Fill out the form and we'll contact you as soon as possible.
            </p>

            <div className="space-y-8 mt-12">

              <div className="flex items-center gap-5">
                <Phone className="text-yellow-400" size={28} />
                <div>
                  <h4 className="font-bold">Phone</h4>
                  <p className="text-gray-400">+91 9209348807</p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <Mail className="text-yellow-400" size={28} />
                <div>
                  <h4 className="font-bold">Email</h4>
                  <p className="text-gray-400">primetech0822@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <MapPin className="text-yellow-400" size={28} />
                <div>
                  <h4 className="font-bold">Location</h4>
                  <p className="text-gray-400">
                    Pune, Maharashtra
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <Clock className="text-yellow-400" size={28} />
                <div>
                  <h4 className="font-bold">Working Hours</h4>
                  <p className="text-gray-400">
                    Mon - Sat | 10:00 AM - 7:00 PM
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* FORM */}

          <div className="bg-white/5 backdrop-blur-xl border border-yellow-400/20 rounded-3xl p-6 md:p-8 lg:p-10">

            <h2 className="text-4xl font-black mb-8">
              Send Enquiry
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-black/30 border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-yellow-400"
              />

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black/30 border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-yellow-400"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-black/30 border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-yellow-400"
              />
                            <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full bg-black/30 border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-yellow-400"
              >
                <option>Website Development</option>
                <option>Brand Identity</option>
                <option>Restaurant Growth</option>
                <option>SEO</option>
                <option>Social Media</option>
                <option>Automation</option>
              </select>

              <textarea
                rows={5}
                placeholder="Tell us about your project..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-black/30 border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-yellow-400"
              />

              <button
                type="submit"
                className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-4 rounded-xl transition-all duration-300"
              >
                Send Enquiry
              </button>

            </form>

          </div>

        </div>

      </section>

     

      {/* CTA */}

      <section className="py-24 bg-neutral-950">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black">
            Ready To Grow?
          </h2>

          <p className="text-gray-400 text-base sm:text-lg md:text-xl mt-6 md:mt-8">
            Book a free consultation and let's discuss your project.
          </p>

        </div>
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 mt-10 md:mt-12">

        <a
          href="https://wa.me/919209348807"
          className="bg-yellow-400 text-black px-10 py-5 rounded-xl font-bold hover:scale-105 transition"
        >
          WhatsApp Us
        </a>

        <a
          href="tel:+919209348807"
          className="border border-yellow-400 px-10 py-5 rounded-xl hover:bg-yellow-400 hover:text-black transition"
        >
          Call Now
        </a>

        <Link
          href="/portfolio"
          className="border border-white/20 px-10 py-5 rounded-xl hover:border-yellow-400 transition flex items-center gap-2 w-auto"
        >
          View Portfolio
          <ArrowRight size={18} />
        </Link>

      </div>

      </section>

    </main>
  );
}