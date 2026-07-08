"use client";

import Link from "next/link";
import {
  ArrowRight,
  Palette,
  PenTool,
  Layers,
  Sparkles,
  BadgeCheck,
  Brush,
  CheckCircle,
  Building2,
} from "lucide-react";

import { motion } from "framer-motion";

const services = [
  {
    icon: Palette,
    title: "Logo Design",
    desc: "Unique premium logos crafted for memorable brand recognition.",
  },
  {
    icon: Brush,
    title: "Visual Identity",
    desc: "Complete visual system including colors, icons and layouts.",
  },
  {
    icon: Layers,
    title: "Brand Guidelines",
    desc: "Professional brand guide for consistent communication.",
  },
  {
    icon: PenTool,
    title: "Typography",
    desc: "Modern font systems that strengthen your brand identity.",
  },
  {
    icon: Building2,
    title: "Business Branding",
    desc: "Business cards, stationery, presentations and corporate assets.",
  },
  {
    icon: Sparkles,
    title: "Social Media Branding",
    desc: "Premium social media templates and profile branding.",
  },
];

const stats = [
  {
    number: "150+",
    label: "Brands Created",
  },
  {
    number: "98%",
    label: "Client Satisfaction",
  },
  {
    number: "100%",
    label: "Unique Designs",
  },
  {
    number: "24/7",
    label: "Support",
  },
];

export default function BrandIdentityPage() {
  return (
    <main className="text-white">

      {/* HERO */}

      <section
        className="relative min-h-screen flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.72),rgba(0,0,0,.86)),url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80')",
        }}
      >

        <div className="max-w-7xl mx-auto px-6">

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="uppercase tracking-[8px] text-yellow-400"
          >
            Brand Identity
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-7xl md:text-8xl font-black mt-8 leading-tight"
          >
            Build A Brand
            <br />
            That
            <span className="text-yellow-400">
              {" "}People Remember
            </span>
          </motion.h1>

          <p className="max-w-3xl text-xl text-gray-300 mt-10 leading-9">
            Create a premium brand identity with strategic design,
            professional visuals and memorable experiences that
            establish trust and long-term recognition.
          </p>

          <div className="flex flex-wrap gap-6 mt-12">

            <Link
              href="/contact"
              className="bg-yellow-400 text-black px-8 py-5 rounded-xl font-bold hover:scale-105 transition"
            >
              Start Your Brand
            </Link>

            <Link
              href="/portfolio"
              className="border border-yellow-400 px-8 py-5 rounded-xl flex items-center gap-3 hover:bg-yellow-400 hover:text-black transition"
            >
              View Portfolio
              <ArrowRight size={20} />
            </Link>

          </div>

        </div>

      </section>

      {/* STATS */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-4 gap-8">

            {stats.map((item) => (

              <div
                key={item.label}
                className="bg-white/5 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-10 text-center hover:-translate-y-2 transition"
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

      {/* SERVICES */}

      <section className="py-24 bg-neutral-950">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">

            Brand Identity Services

          </h2>

          <p className="text-center text-gray-400 mt-8 max-w-3xl mx-auto">

            Everything your business needs to build a premium,
            memorable and consistent brand.

          </p>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-20">

            {services.map((item) => {

              const Icon = item.icon;

              return (

                <motion.div
                  key={item.title}
                  whileHover={{ y: -10 }}
                  className="bg-white/5 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8"
                >

                  <Icon
                    size={48}
                    className="text-yellow-400"
                  />

                  <h3 className="text-3xl font-bold mt-8">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 mt-6 leading-8">
                    {item.desc}
                  </p>

                </motion.div>

              );

            })}

          </div>

        </div>

      </section>

            {/* BRAND PROCESS */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">
            Our Branding Process
          </h2>

          <p className="text-center text-gray-400 mt-8 max-w-3xl mx-auto">
            We build brands through research, strategy and premium design
            that creates long-term recognition.
          </p>

          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mt-20">

            {[
              "Discovery Call",
              "Market Research",
              "Brand Strategy",
              "Logo Concepts",
              "Color Palette",
              "Typography System",
              "Brand Guidelines",
              "Final Delivery",
            ].map((step,index)=>(

              <motion.div

                key={step}

                whileHover={{y:-10}}

                className="bg-white/5 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8"

              >

                <div className="text-5xl font-black text-yellow-400">

                  0{index+1}

                </div>

                <h3 className="text-2xl font-bold mt-8">

                  {step}

                </h3>

                <p className="text-gray-400 mt-5 leading-8">

                  Every step is designed to build a premium,
                  memorable and professional business identity.

                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* WHAT YOU RECEIVE */}

      <section className="py-24 bg-neutral-950">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">

            What You'll Receive

          </h2>

          <div className="grid lg:grid-cols-3 gap-8 mt-20">

            {[
              "Premium Logo Design",
              "AI, SVG, PNG Files",
              "Brand Guidelines PDF",
              "Color Palette",
              "Typography System",
              "Business Card Design",
              "Letterhead Design",
              "Email Signature",
              "Social Media Kit",
            ].map((item)=>(

              <motion.div

                key={item}

                whileHover={{scale:1.03}}

                className="bg-white/5 backdrop-blur-xl border border-yellow-400/20 rounded-3xl p-8"

              >

                <BadgeCheck
                  className="text-yellow-400"
                  size={42}
                />

                <h3 className="text-2xl font-bold mt-6">

                  {item}

                </h3>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* PACKAGES */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">

            Branding Packages

          </h2>

          <div className="grid lg:grid-cols-3 gap-10 mt-20">

            {[
              {
                title:"Starter",
                price:"₹9,999",
                features:[
                  "Logo Design",
                  "Color Palette",
                  "Typography",
                  "PNG & SVG Files",
                  "3 Revisions",
                ],
              },
              {
                title:"Business",
                price:"₹24,999",
                features:[
                  "Premium Logo",
                  "Brand Guidelines",
                  "Business Card",
                  "Stationery Kit",
                  "Social Media Kit",
                ],
              },
              {
                title:"Enterprise",
                price:"Custom",
                features:[
                  "Complete Brand Strategy",
                  "Visual Identity",
                  "Packaging Design",
                  "Brand Assets",
                  "Priority Support",
                ],
              },
            ].map((plan)=>(

              <motion.div

                key={plan.title}

                whileHover={{
                  scale:1.03,
                  y:-10,
                }}

                className="bg-white/5 backdrop-blur-xl border border-yellow-400/20 rounded-3xl p-10"

              >

                <h3 className="text-4xl font-black">

                  {plan.title}

                </h3>

                <div className="text-yellow-400 text-5xl font-black mt-8">

                  {plan.price}

                </div>

                <div className="space-y-5 mt-10">

                  {plan.features.map((feature)=>(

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
                <button className="w-full mt-10 bg-yellow-400 text-black py-4 rounded-xl font-bold hover:scale-105 transition">

                  Choose Package

                </button>
                  </Link>
              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* WHY BRANDING */}

      <section className="py-24 bg-neutral-950">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">

            Why Branding Matters

          </h2>

          <div className="grid lg:grid-cols-3 gap-8 mt-20">

            {[
              "Professional Business Image",
              "Increase Customer Trust",
              "Better Brand Recognition",
              "Higher Conversion Rate",
              "Premium Market Position",
              "Consistent Brand Experience",
            ].map((item)=>(

              <motion.div

                key={item}

                whileHover={{y:-10}}

                className="bg-white/5 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8"

              >

                <CheckCircle
                  size={42}
                  className="text-yellow-400"
                />

                <h3 className="text-2xl font-bold mt-6">

                  {item}

                </h3>

              </motion.div>

            ))}

          </div>

        </div>

      </section>
      
            {/* BRAND SHOWCASE */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">
            Brand Showcase
          </h2>

          <p className="text-center text-gray-400 mt-8 max-w-3xl mx-auto">
            Every brand we create is designed to look premium across every
            customer touchpoint—from digital platforms to printed materials.
          </p>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-20">

            {[
              {
                title:"Premium Logo Mockups",
                desc:"Professional logo presentation with realistic branding mockups."
              },
              {
                title:"Business Card Design",
                desc:"Luxury business cards that create a memorable first impression."
              },
              {
                title:"Website Branding",
                desc:"Modern website visuals aligned with your complete identity."
              },
              {
                title:"Social Media Kit",
                desc:"Instagram, Facebook and LinkedIn branding templates."
              },
              {
                title:"Packaging Design",
                desc:"Premium product packaging with consistent branding."
              },
              {
                title:"Presentation Kit",
                desc:"Corporate presentations, proposals and pitch decks."
              }
            ].map((item)=>(

              <motion.div

                key={item.title}

                whileHover={{
                  y:-10,
                  scale:1.02
                }}

                className="bg-white/5 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8"

              >

                <Sparkles
                  size={46}
                  className="text-yellow-400"
                />

                <h3 className="text-2xl font-bold mt-8">

                  {item.title}

                </h3>

                <p className="text-gray-400 mt-5 leading-8">

                  {item.desc}

                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* FAQ */}

      <section className="py-24 bg-neutral-950">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">

            Frequently Asked Questions

          </h2>

          <div className="space-y-8 mt-20">

            {[
              {
                q:"Why is branding important?",
                a:"Branding creates trust, improves recognition and helps your business stand out from competitors."
              },
              {
                q:"Will I own the logo?",
                a:"Yes. Once the project is completed, all final files belong to you."
              },
              {
                q:"Do you provide editable source files?",
                a:"Yes. We provide AI, SVG, PDF, PNG and other required formats."
              },
              {
                q:"Can you redesign my existing brand?",
                a:"Absolutely. We can modernize your current branding while maintaining your business identity."
              },
              {
                q:"Do you design social media branding too?",
                a:"Yes. We create profile branding, post templates, story templates and complete social media kits."
              }
            ].map((faq)=>(

              <motion.div

                key={faq.q}

                whileHover={{scale:1.01}}

                className="bg-white/5 backdrop-blur-xl border border-yellow-400/20 rounded-3xl p-8"

              >

                <h3 className="text-2xl font-bold">

                  {faq.q}

                </h3>

                <p className="text-gray-400 mt-5 leading-8">

                  {faq.a}

                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* FINAL CTA */}

      <section

        className="relative py-32 bg-cover bg-center"

        style={{
          backgroundImage:
          "linear-gradient(rgba(0,0,0,.82),rgba(0,0,0,.90)),url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80')"
        }}

      >

        <div className="max-w-5xl mx-auto px-6 text-center">

          <Palette

            size={72}

            className="mx-auto text-yellow-400"

          />

          <h2 className="text-6xl md:text-7xl font-black mt-10 leading-tight">

            Ready To Build
            <br />

            <span className="text-yellow-400">

              Your Brand?

            </span>

          </h2>

          <p className="text-gray-300 text-xl mt-10 leading-9">

            Create a premium identity that customers trust,
            remember and proudly recommend. Let PrimeTech
            transform your business into a recognizable brand.

          </p>

          <div className="flex justify-center gap-6 mt-14 flex-wrap">

            <Link

              href="/contact"

              className="bg-yellow-400 text-black px-10 py-5 rounded-xl font-bold hover:scale-105 transition"

            >

              Start Your Brand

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