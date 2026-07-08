"use client";

import Link from "next/link";
import {
  ArrowRight,
  Search,
  Globe,
  BarChart3,
  FileSearch,
  TrendingUp,
  CheckCircle,
  Target,
  LineChart,
} from "lucide-react";
import { motion } from "framer-motion";

const seoServices = [
  {
    icon: Search,
    title: "Technical SEO",
    desc: "Improve website speed, indexing, Core Web Vitals and technical health.",
  },
  {
    icon: Globe,
    title: "Local SEO",
    desc: "Rank your business on Google Maps and local search results.",
  },
  {
    icon: FileSearch,
    title: "On-Page SEO",
    desc: "Content optimization, metadata, schema and keyword placement.",
  },
  {
    icon: TrendingUp,
    title: "Off-Page SEO",
    desc: "Authority building through backlinks and outreach strategies.",
  },
  {
    icon: Target,
    title: "Keyword Research",
    desc: "Target high-converting keywords with business intent.",
  },
  {
    icon: BarChart3,
    title: "Monthly Reports",
    desc: "Detailed performance reports with ranking improvements.",
  },
];

const stats = [
  {
    number: "300%",
    label: "Traffic Growth",
  },
  {
    number: "90+",
    label: "SEO Score",
  },
  {
    number: "50+",
    label: "Keywords Ranked",
  },
  {
    number: "24/7",
    label: "Monitoring",
  },
];

export default function SEOPage() {
  return (
    <main className="text-white">

      {/* HERO */}

      <section
        className="relative min-h-screen flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.72),rgba(0,0,0,.84)),url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=80')",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="uppercase tracking-[8px] text-yellow-400"
          >
            Search Engine Optimization
          </motion.p>

          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-7xl md:text-8xl font-black mt-8 leading-tight"
          >
            Rank Higher.
            <br />
            Get More
            <span className="text-yellow-400">
              {" "}Customers
            </span>
          </motion.h1>

          <p className="max-w-3xl text-xl text-gray-300 mt-10 leading-9">
            We help businesses dominate Google search through technical SEO,
            local SEO, keyword research, content optimization and
            long-term growth strategies.
          </p>

          <div className="flex flex-wrap gap-6 mt-12">

            <Link
              href="/contact"
              className="bg-yellow-400 text-black px-8 py-5 rounded-xl font-bold hover:scale-105 transition"
            >
              Get Free SEO Audit
            </Link>

            <Link
              href="/portfolio"
              className="border border-yellow-400 px-8 py-5 rounded-xl flex items-center gap-3 hover:bg-yellow-400 hover:text-black transition"
            >
              View Case Studies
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

      {/* SEO SERVICES */}

      <section className="py-24 bg-neutral-950">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">

            Complete SEO Services

          </h2>

          <p className="text-center text-gray-400 mt-8 max-w-3xl mx-auto">

            Everything required to improve rankings,
            traffic and business growth.

          </p>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-20">

            {seoServices.map((item)=>{

              const Icon=item.icon;

              return(

                <motion.div
                  whileHover={{y:-10}}
                  key={item.title}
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

              )

            })}

          </div>

        </div>

      </section>
       
             {/* SEO PROCESS */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-6xl font-black text-center">
            Our SEO Process
          </h2>

          <p className="text-gray-400 text-center mt-8 max-w-3xl mx-auto">
            We follow a proven SEO framework that improves rankings,
            increases organic traffic and generates qualified leads.
          </p>

          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mt-20">

            {[
              "Website Audit",
              "Keyword Research",
              "On-Page SEO",
              "Technical SEO",
              "Content Strategy",
              "Link Building",
              "Monthly Reports",
              "Continuous Optimization",
            ].map((step,index)=>(

              <motion.div
                key={step}
                whileHover={{y:-10}}
                className="bg-white/5 backdrop-blur-xl border border-yellow-400/20 rounded-3xl p-8"
              >

                <div className="text-yellow-400 text-5xl font-black">

                  0{index+1}

                </div>

                <h3 className="text-2xl font-bold mt-8">

                  {step}

                </h3>

                <p className="text-gray-400 mt-5 leading-8">

                  Optimized using industry best practices
                  and Google's latest recommendations.

                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* SEO PACKAGES */}

      <section className="py-24 bg-neutral-950">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">

            SEO Packages

          </h2>

          <div className="grid lg:grid-cols-3 gap-10 mt-20">

            {[
              {
                title:"Starter",
                price:"₹9,999",
                features:[
                  "Website Audit",
                  "10 Keywords",
                  "Technical SEO",
                  "Monthly Report",
                  "Email Support",
                ],
              },
              {
                title:"Growth",
                price:"₹19,999",
                features:[
                  "25 Keywords",
                  "Local SEO",
                  "Content Optimization",
                  "Backlinks",
                  "Performance Tracking",
                ],
              },
              {
                title:"Enterprise",
                price:"Custom",
                features:[
                  "Unlimited Keywords",
                  "Competitor Analysis",
                  "Advanced Link Building",
                  "Weekly Reports",
                  "Priority Support",
                ],
              },
            ].map((plan)=>(

              <motion.div

                key={plan.title}

                whileHover={{
                  scale:1.03,
                  y:-10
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
                        size={22}
                        className="text-yellow-400"
                      />

                      <span className="text-gray-300">

                        {feature}

                      </span>

                    </div>

                  ))}

                </div>
                  <Link href="/contact">
                <button className="w-full mt-10 bg-yellow-400 text-black py-4 rounded-xl font-bold hover:scale-105 transition">

                  Choose Plan

                </button>
                </Link>
              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* TOOLS */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">

            SEO Tools We Use

          </h2>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-20">

            {[
              "Google Search Console",
              "Google Analytics",
              "Ahrefs",
              "SEMrush",
              "PageSpeed Insights",
              "Google Business Profile",
            ].map((tool)=>(

              <motion.div

                key={tool}

                whileHover={{scale:1.03}}

                className="bg-white/5 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8"

              >

                <LineChart
                  className="text-yellow-400"
                  size={42}
                />

                <h3 className="text-2xl font-bold mt-6">

                  {tool}

                </h3>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* WHY PRIMETECH SEO */}

      <section className="py-24 bg-neutral-950">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">

            Why PrimeTech SEO?

          </h2>

          <div className="grid lg:grid-cols-3 gap-8 mt-20">

            {[
              "Google Best Practices",
              "Long-Term Organic Growth",
              "Transparent Reporting",
              "Dedicated SEO Experts",
              "High Conversion Strategy",
              "Continuous Improvement",
            ].map((item)=>(

              <motion.div

                key={item}

                whileHover={{y:-10}}

                className="bg-white/5 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8"

              >

                <CheckCircle
                  className="text-yellow-400"
                  size={40}
                />

                <h3 className="text-2xl font-bold mt-6">

                  {item}

                </h3>

              </motion.div>

            ))}

          </div>

        </div>

      </section>
       
             {/* FAQ */}

      <section className="py-24">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">
            Frequently Asked Questions
          </h2>

          <div className="space-y-8 mt-20">

            {[
              {
                q: "How long does SEO take to show results?",
                a: "SEO is a long-term strategy. Most businesses start seeing measurable improvements within 2–4 months depending on competition and website condition.",
              },
              {
                q: "Do you guarantee #1 Google rankings?",
                a: "No ethical SEO agency can guarantee the #1 position. We follow Google's best practices to maximize long-term rankings and organic growth.",
              },
              {
                q: "Do you provide Local SEO?",
                a: "Yes. We optimize Google Business Profile, local citations, maps visibility and location-based keywords.",
              },
              {
                q: "Will I receive monthly reports?",
                a: "Absolutely. Every client receives detailed reports covering rankings, traffic, conversions and completed SEO work.",
              },
              {
                q: "Do you optimize existing websites?",
                a: "Yes. Whether your website is built with Next.js, WordPress or another platform, we can optimize it.",
              },
            ].map((faq) => (

              <motion.div
                key={faq.q}
                whileHover={{ scale: 1.01 }}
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

      {/* CTA */}

      <section
        className="relative py-32 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.82),rgba(0,0,0,.90)),url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=80')",
        }}
      >

        <div className="max-w-5xl mx-auto px-6 text-center">

          <Search
            size={70}
            className="mx-auto text-yellow-400"
          />

          <h2 className="text-6xl md:text-7xl font-black mt-10 leading-tight">

            Ready To Rank
            <br />

            <span className="text-yellow-400">

              #1 On Google?

            </span>

          </h2>

          <p className="text-gray-300 text-xl mt-10 leading-9">

            Let PrimeTech help your business grow with
            professional SEO strategies, technical optimization,
            local search visibility and long-term organic traffic.

          </p>

          <div className="flex justify-center gap-6 mt-14 flex-wrap">

            <Link
              href="/contact"
              className="bg-yellow-400 text-black px-10 py-5 rounded-xl font-bold hover:scale-105 transition"
            >
              Get Free SEO Audit
            </Link>

            <Link
              href="/portfolio"
              className="border border-yellow-400 px-10 py-5 rounded-xl hover:bg-yellow-400 hover:text-black transition"
            >
              View Success Stories
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}