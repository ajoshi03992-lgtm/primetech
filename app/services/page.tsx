"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Globe,
  Search,
  Palette,
  UtensilsCrossed,
  Bot,
  Megaphone,
  ArrowRight,
} from "lucide-react";
import { main } from "framer-motion/client";

export default function ServicesPage() {
  return (
    <main className="bg-black text-white overflow-hidden">

      {/* ================= HERO ================= */}

      <section
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.85),rgba(0,0,0,.90)),url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2000')",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 text-center">

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6 }}
            className="uppercase tracking-[8px] text-yellow-400"
          >
            Premium Growth Services
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
            className="text-6xl md:text-8xl font-black mt-8 leading-tight"
          >
            Everything Your
            <br />
            <span className="text-yellow-400">
              Business Needs
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .3 }}
            className="max-w-3xl mx-auto text-xl text-gray-300 mt-10 leading-9"
          >
            From Premium Websites to Branding,
            Restaurant Growth, SEO, Automation
            and Digital Marketing —
            everything under one roof.
          </motion.p>

          <div className="flex flex-wrap justify-center gap-6 mt-14">

            <Link
              href="/contact"
              className="bg-yellow-400 text-black px-10 py-5 rounded-xl font-bold hover:scale-105 transition"
            >
              Book Free Consultation
            </Link>

            <Link
              href="#all-services"
              className="border border-yellow-400 px-10 py-5 rounded-xl hover:bg-yellow-400 hover:text-black transition"
            >
              Explore Services
            </Link>

          </div>

        </div>
      </section>

      {/* ================= SERVICES ================= */}

      <section
        id="all-services"
        className="py-28"
      >

        <div className="max-w-7xl mx-auto px-6">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
          >

            <p className="uppercase tracking-[6px] text-yellow-400 text-center">
              Our Services
            </p>

            <h2 className="text-6xl font-black text-center mt-5">
              Solutions That Grow
              <br />
              Your Business
            </h2>

          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 mt-20">

            {[
              {
                icon: <Globe size={42} />,
                title: "Website Development",
                desc: "Premium business websites, ecommerce stores and custom web applications.",
                link: "/services/website-development",
              },
              {
                icon: <Palette size={42} />,
                title: "Brand Identity",
                desc: "Professional logo design, branding and complete visual identity.",
                link: "/services/branding",
              },
              {
                icon: <Search size={42} />,
                title: "SEO Optimization",
                desc: "Technical SEO, Local SEO and Google Business optimisation.",
                link: "/services/seo",
              },
              {
                icon: <UtensilsCrossed size={42} />,
                title: "Restaurant Growth",
                desc: "Swiggy, Zomato, Google Business and restaurant growth solutions.",
                link: "/services/restaurant-growth",
              },
                            {
                icon: <Bot size={42} />,
                title: "Business Automation",
                desc: "CRM, WhatsApp automation, enquiry systems and workflow automation.",
                link: "/services/automation",
              },
              {
                icon: <Megaphone size={42} />,
                title: "Digital Marketing",
                desc: "Social media management, Meta Ads, Google Ads and complete online marketing.",
                link: "/services/social-media",
              },
            ].map((service, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -12,
                  scale: 1.02,
                }}
                viewport={{ once: true }}
                className="rounded-3xl border border-yellow-400/20 bg-white/5 backdrop-blur-xl p-10"
              >

                <div className="text-yellow-400">
                  {service.icon}
                </div>

                <h3 className="text-3xl font-black mt-8">
                  {service.title}
                </h3>

                <p className="text-gray-400 leading-8 mt-6">
                  {service.desc}
                </p>

                <div className="flex gap-4 mt-10">

                  <Link
                    href={service.link}
                    className="bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold hover:scale-105 duration-300 flex items-center gap-2"
                  >
                    Learn More
                    <ArrowRight size={18} />
                  </Link>

                  <Link
                    href="/contact"
                    className="border border-yellow-400 px-6 py-3 rounded-xl hover:bg-yellow-400 hover:text-black duration-300"
                  >
                    Get Quote
                  </Link>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* ========================= */}
      {/* WHY CHOOSE PRIMETECH */}
      {/* ========================= */}

      <section className="py-28 bg-white/[0.02]">

        <div className="max-w-7xl mx-auto px-6">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
          >

            <p className="uppercase tracking-[6px] text-yellow-400 text-center">
              Why Choose Us
            </p>

            <h2 className="text-6xl font-black text-center mt-5">
              Why Businesses Trust
              <br />
              PrimeTech
            </h2>

            <p className="text-gray-400 text-center max-w-3xl mx-auto mt-6">
              We focus on business growth instead of just building websites.
              Every solution is designed to generate leads, improve branding,
              and help your business scale.
            </p>

          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 mt-20">
                        {[
              {
                icon: "⚡",
                title: "Fast Performance",
                desc: "Optimized websites with excellent speed, security and smooth user experience."
              },
              {
                icon: "🎯",
                title: "Business Focused",
                desc: "Every project is designed to generate more enquiries and increase conversions."
              },
              {
                icon: "💎",
                title: "Premium UI/UX",
                desc: "Modern, luxury interfaces that build trust and improve your brand image."
              },
              {
                icon: "📈",
                title: "Growth Strategy",
                desc: "SEO, branding and marketing are integrated into every project."
              },
              {
                icon: "🤝",
                title: "Long-Term Support",
                desc: "Continuous updates, maintenance and technical support after launch."
              },
              {
                icon: "🚀",
                title: "Latest Technology",
                desc: "Built using modern frameworks for speed, scalability and reliability."
              }

            ].map((item, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: .6,
                  delay: index * .08
                }}
                whileHover={{
                  y: -10,
                  scale: 1.02
                }}
                viewport={{ once: true }}
                className="rounded-3xl bg-white/5 border border-yellow-400/20 backdrop-blur-xl p-10"
              >

                <div className="text-6xl">
                  {item.icon}
                </div>

                <h3 className="text-3xl font-black mt-8">
                  {item.title}
                </h3>

                <p className="text-gray-400 leading-8 mt-5">
                  {item.desc}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* ========================= */}
      {/* OUR PROCESS */}
      {/* ========================= */}

      <section className="py-28">

        <div className="max-w-7xl mx-auto px-6">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
          >

            <p className="uppercase tracking-[6px] text-yellow-400 text-center">
              Process
            </p>

            <h2 className="text-6xl font-black text-center mt-5">
              How We Work
            </h2>

          </motion.div>

          <div className="grid lg:grid-cols-4 gap-8 mt-20">
          </div>
                      {[
              {
                step: "01",
                title: "Discovery",
                desc: "Understanding your business, goals and requirements."
              },
              {
                step: "02",
                title: "Planning",
                desc: "Creating wireframes, strategy and project roadmap."
              },
              {
                step: "03",
                title: "Development",
                desc: "Building a premium, responsive and high-performance solution."
              },
              {
                step: "04",
                title: "Launch & Growth",
                desc: "Deployment, SEO, optimisation and long-term support."
              }

            ].map((item, index) => (

              <motion.div
                key={index}
                whileHover={{
                  y: -10,
                  scale: 1.02
                }}
                className="rounded-3xl border border-yellow-400/20 bg-white/5 backdrop-blur-xl p-10"
              >

                <h2 className="text-7xl font-black text-yellow-400">
                  {item.step}
                </h2>

                <h3 className="text-3xl font-black mt-8">
                  {item.title}
                </h3>

                <p className="text-gray-400 leading-8 mt-5">
                  {item.desc}
                </p>

              </motion.div>

            ))}

          </div>

      </section>

      {/* ========================= */}
      {/* COMPANY STATS */}
      {/* ========================= */}

      <section className="py-28 bg-white/[0.02]">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {[
              {
                number: "50+",
                label: "Projects"
              },
              {
                number: "20+",
                label: "Clients"
              },
              {
                number: "99%",
                label: "Satisfaction"
              },
              {
                number: "24/7",
                label: "Support"
              }

            ].map((stat, index) => (

              <motion.div
                key={index}
                whileHover={{
                  y: -8,
                  scale: 1.03
                }}
                className="rounded-3xl border border-yellow-400/20 bg-white/5 backdrop-blur-xl p-10 text-center"
              >

                <h2 className="text-6xl font-black text-yellow-400">
                  {stat.number}
                </h2>

                <p className="text-gray-400 mt-5 text-lg">
                  {stat.label}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* ========================= */}
      {/* FINAL CTA */}
      {/* ========================= */}

      <section className="py-32">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-6xl md:text-7xl font-black">

            Ready To Grow

            <span className="text-yellow-400">

              {" "}Your Business?

            </span>

          </h2>

          <p className="text-xl text-gray-400 mt-8 leading-9">

            Let's build something amazing together.
            Get a free consultation and discover how
            PrimeTech can help your business grow.

          </p>

          <div className="flex flex-wrap justify-center gap-6 mt-14">

            <Link
              href="/contact"
              className="bg-yellow-400 text-black px-10 py-5 rounded-xl font-bold hover:scale-105 transition"
            >
              Get Started
            </Link>

            <Link
              href="/portfolio"
              className="border border-yellow-400 px-10 py-5 rounded-xl hover:bg-yellow-400 hover:text-black transition"
            >
              View Portfolio
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}
            