"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  Globe,
  Smartphone,
  ShieldCheck,
  Zap,
  Code2,
  Search,
  Server,
  Database,
} from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { number: "100+", label: "Projects Delivered" },
  { number: "99%", label: "Client Satisfaction" },
  { number: "24/7", label: "Support" },
  { number: "5★", label: "Google Rating" },
];

const websiteTypes = [
  "Business Website",
  "Corporate Website",
  "Restaurant Website",
  "Portfolio Website",
  "Landing Page",
  "E-Commerce Website",
];

const technologies = [
  { icon: Code2, title: "Next.js" },
  { icon: Globe, title: "React" },
  { icon: Server, title: "Node.js" },
  { icon: Database, title: "MongoDB" },
  { icon: Zap, title: "Tailwind CSS" },
  { icon: Search, title: "SEO Ready" },
];

const packages = [
  {
    title: "Starter",
    price: "₹15,000",
    features: [
      "5 Pages",
      "Responsive Design",
      "Contact Form",
      "Basic SEO",
      "7 Days Delivery",
    ],
  },
  {
    title: "Growth",
    price: "₹35,000",
    features: [
      "10 Pages",
      "Premium UI",
      "CMS",
      "Advanced SEO",
      "Animations",
      "15 Days Delivery",
    ],
  },
  {
    title: "Enterprise",
    price: "Custom",
    features: [
      "Unlimited Pages",
      "CRM Integration",
      "Automation",
      "Dashboard",
      "Priority Support",
    ],
  },
];

export default function WebsiteDevelopmentPage() {
  return (
    <main className="bg-black text-white">

      {/* HERO */}

      <section
        className="relative min-h-screen flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.72),rgba(0,0,0,.82)),url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80')",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="uppercase tracking-[8px] text-yellow-400"
          >
            PRIME WEBSITE DEVELOPMENT
          </motion.p>

          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: .7 }}
            className="text-7xl font-black mt-8 leading-tight"
          >
            Websites That
            <br />
            Grow Your
            <span className="text-yellow-400"> Business</span>
          </motion.h1>

          <p className="text-gray-300 text-xl max-w-3xl mt-10 leading-9">
            We build lightning-fast, premium websites that generate leads,
            increase trust, improve SEO rankings and help businesses scale
            faster.
          </p>

          <div className="flex flex-wrap gap-6 mt-12">

            <Link
              href="/contact"
              className="bg-yellow-400 text-black px-8 py-5 rounded-xl font-bold hover:scale-105 transition"
            >
              Book Free Consultation
            </Link>

            <Link
              href="/portfolio"
              className="border border-yellow-400 px-8 py-5 rounded-xl flex items-center gap-3 hover:bg-yellow-400 hover:text-black transition"
            >
              View Portfolio
              <ArrowRight size={20}/>
            </Link>

          </div>

        </div>
      </section>

      {/* STATS */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-4 gap-8">

            {stats.map((item)=>(
              <div
                key={item.label}
                className="bg-white/5 backdrop-blur-xl border border-yellow-400/20 rounded-3xl p-10 text-center hover:-translate-y-2 transition"
              >
                <h2 className="text-6xl font-black text-yellow-400">
                  {item.number}
                </h2>

                <p className="mt-5 text-gray-300">
                  {item.label}
                </p>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* WHY CHOOSE US */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-6xl font-black text-center">
            Why Choose PrimeTech
          </h2>

          <p className="text-center text-gray-400 mt-8 max-w-3xl mx-auto">
            Every website is engineered for performance, conversions,
            scalability and long-term business growth.
          </p>

          <div className="grid lg:grid-cols-4 gap-8 mt-20">

            {[
              {
                icon: Globe,
                title: "SEO Ready",
                desc: "Rank higher on Google with clean code.",
              },
              {
                icon: Smartphone,
                title: "Responsive",
                desc: "Perfect on desktop, tablet and mobile.",
              },
              {
                icon: Zap,
                title: "Lightning Fast",
                desc: "Optimized for Core Web Vitals.",
              },
              {
                icon: ShieldCheck,
                title: "Secure",
                desc: "Enterprise-level security practices.",
              },
            ].map((item)=>{

              const Icon=item.icon;

              return(
                <motion.div
                  whileHover={{y:-10}}
                  key={item.title}
                  className="bg-white/5 backdrop-blur-xl border border-yellow-400/20 rounded-3xl p-8"
                >
                  <Icon className="text-yellow-400" size={46}/>

                  <h3 className="text-3xl font-bold mt-8">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 mt-6 leading-8">
                    {item.desc}
                  </p>

                </motion.div>
              )

            })}

          </div>

        </div>

      </section>
            {/* WEBSITE TYPES */}

      <section className="py-24 bg-gradient-to-b from-black to-neutral-950">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-6xl font-black text-center">
            Website Solutions We Build
          </h2>

          <p className="text-center text-gray-400 mt-8 max-w-3xl mx-auto">
            Every business is different. We build customized websites
            that are designed specifically for your industry and goals.
          </p>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-20">

            {websiteTypes.map((item) => (

              <motion.div
                key={item}
                whileHover={{
                  y: -12,
                  scale: 1.02,
                }}
                className="bg-white/5 backdrop-blur-xl rounded-3xl border border-yellow-500/20 p-10 hover:border-yellow-400 transition-all duration-300"
              >

                <CheckCircle
                  className="text-yellow-400"
                  size={40}
                />

                <h3 className="text-3xl font-bold mt-8">
                  {item}
                </h3>

                <p className="text-gray-400 mt-6 leading-8">
                  Premium UI, responsive layouts,
                  SEO optimization and modern
                  technology stack for maximum
                  business growth.
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* TECHNOLOGIES */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">
            Modern Technologies
          </h2>

          <p className="text-center text-gray-400 mt-8">
            Enterprise-grade technology stack.
          </p>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-20">

            {technologies.map((tech) => {

              const Icon = tech.icon;

              return (

                <motion.div

                  whileHover={{
                    scale: 1.04,
                  }}

                  key={tech.title}

                  className="bg-white/5 backdrop-blur-xl rounded-3xl border border-yellow-400/20 p-10 text-center"

                >

                  <Icon

                    size={50}

                    className="mx-auto text-yellow-400"

                  />

                  <h3 className="text-3xl font-bold mt-8">

                    {tech.title}

                  </h3>

                </motion.div>

              );

            })}

          </div>

        </div>

      </section>

      {/* DEVELOPMENT PROCESS */}

      <section className="py-24 bg-neutral-950">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">
            Our Development Process
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

            {[
              "Discovery",
              "Planning",
              "UI/UX Design",
              "Development",
              "Testing",
              "SEO Setup",
              "Deployment",
              "Support",
            ].map((step, index) => (

              <motion.div

                key={step}

                whileHover={{
                  y: -8,
                }}

                className="bg-white/5 rounded-3xl border border-yellow-500/20 p-8"

              >

                <div className="text-yellow-400 text-5xl font-black">

                  0{index + 1}

                </div>

                <h3 className="text-2xl font-bold mt-8">

                  {step}

                </h3>

                <p className="text-gray-400 mt-5 leading-8">

                  We follow a structured workflow to
                  deliver scalable, secure and premium
                  websites.

                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* PACKAGES */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">

            Pricing Packages

          </h2>

          <p className="text-center text-gray-400 mt-8">

            Choose the plan that fits your business.

          </p>

          <div className="grid lg:grid-cols-3 gap-10 mt-20">

            {packages.map((pkg) => (

              <motion.div

                whileHover={{
                  y: -12,
                  scale: 1.03,
                }}

                key={pkg.title}

                className="rounded-3xl bg-white/5 border border-yellow-400/20 backdrop-blur-xl p-10"

              >

                <h3 className="text-4xl font-black">

                  {pkg.title}

                </h3>

                <div className="text-5xl font-black text-yellow-400 mt-8">

                  {pkg.price}

                </div>

                <div className="space-y-5 mt-10">

                  {pkg.features.map((feature) => (

                    <div
                      key={feature}
                      className="flex items-center gap-4"
                    >

                      <CheckCircle
                        className="text-yellow-400"
                        size={22}
                      />

                      <span className="text-gray-300">

                        {feature}

                      </span>

                    </div>

                  ))}

                </div>
                <Link href="/contact">
                <button
                  className="w-full mt-10 py-4 rounded-xl bg-yellow-400 text-black font-bold hover:scale-105 transition"
                >
                  Get Started
                </button>
                  </Link>
              </motion.div>
              

            ))}

          </div>

        </div>

      </section>
            {/* FAQ */}

      <section className="py-24 bg-neutral-950">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-6xl font-black text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-8 mt-20">

            {[
              {
                q: "How long does it take to build a website?",
                a: "Most business websites are completed within 7–15 working days depending on project complexity.",
              },
              {
                q: "Will my website be mobile responsive?",
                a: "Yes. Every PrimeTech website is fully responsive and optimized for desktop, tablet and mobile devices.",
              },
              {
                q: "Will my website rank on Google?",
                a: "We build SEO-ready websites with optimized structure, metadata, performance and clean code.",
              },
              {
                q: "Can I update my website later?",
                a: "Absolutely. We build scalable websites that can easily be updated and expanded in the future.",
              },
              {
                q: "Do you provide maintenance?",
                a: "Yes. We offer monthly maintenance, security updates, backups and continuous improvements.",
              },
            ].map((faq) => (

              <div
                key={faq.q}
                className="bg-white/5 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8"
              >

                <h3 className="text-2xl font-bold text-white">
                  {faq.q}
                </h3>

                <p className="text-gray-400 mt-5 leading-8">
                  {faq.a}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* CTA */}

      <section
        className="relative py-32 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.80),rgba(0,0,0,.88)),url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80')",
        }}
      >

        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-6xl md:text-7xl font-black leading-tight">

            Ready To Build
            <br />

            <span className="text-yellow-400">

              Your Dream Website?

            </span>

          </h2>

          <p className="text-gray-300 text-xl mt-10 leading-9">

            Whether you're launching a startup,
            scaling a restaurant,
            or building a corporate brand,
            PrimeTech delivers high-performance websites
            designed to generate leads and grow revenue.

          </p>

          <div className="flex justify-center gap-6 mt-14 flex-wrap">

            <Link
              href="/contact"
              className="bg-yellow-400 text-black px-10 py-5 rounded-xl font-bold hover:scale-105 transition"
            >
              Book Free Consultation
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