"use client";

import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Video,
  TrendingUp,
  Users,
  Target,
  CheckCircle,
  BarChart3,
} from "lucide-react";

import { motion } from "framer-motion";

const services = [
  {
    icon: Video,
    title: "Reels Strategy",
    desc: "High-performing reels designed for maximum reach and engagement.",
  },
  {
    icon: Camera,
    title: "Content Creation",
    desc: "Professional creatives that build trust and increase conversions.",
  },
  {
    icon: Target,
    title: "Paid Advertising",
    desc: "Meta Ads campaigns focused on generating quality leads and sales.",
  },
  {
    icon: Users,
    title: "Community Management",
    desc: "Increase engagement and build long-term customer relationships.",
  },
  {
    icon: TrendingUp,
    title: "Growth Analytics",
    desc: "Track performance and optimize strategies every month.",
  },
];

const stats = [
  {
    number: "10M+",
    label: "Monthly Reach",
  },
  {
    number: "500+",
    label: "Campaigns",
  },
  {
    number: "98%",
    label: "Client Satisfaction",
  },
  {
    number: "24/7",
    label: "Support",
  },
];

export default function SocialMediaPage() {
  return (
    <main className="text-white">

      {/* HERO */}

      <section
        className="relative min-h-screen flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.72),rgba(0,0,0,.84)),url('https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1800&q=80')",
        }}
      >

        <div className="max-w-7xl mx-auto px-6">

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="uppercase tracking-[8px] text-yellow-400"
          >
            Social Media Marketing
          </motion.p>

          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-7xl md:text-8xl font-black mt-8 leading-tight"
          >
            Grow Faster
            <br />
            On
            <span className="text-yellow-400">
              {" "}Social Media
            </span>
          </motion.h1>

          <p className="max-w-3xl text-xl text-gray-300 mt-10 leading-9">

            Build your brand with premium content,
            viral reels,
            targeted advertising,
            professional branding and
            measurable business growth.

          </p>

          <div className="flex flex-wrap gap-6 mt-12">

            <Link
              href="/contact"
              className="bg-yellow-400 text-black px-8 py-5 rounded-xl font-bold hover:scale-105 transition"
            >
              Get Free Strategy Call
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

            Social Media Services

          </h2>

          <p className="text-center text-gray-400 mt-8 max-w-3xl mx-auto">

            Everything you need to build an unforgettable online brand.

          </p>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-20">

            {services.map((item)=>{

              const Icon=item.icon;

              return(

                <motion.div

                  key={item.title}

                  whileHover={{y:-10}}

                  className="bg-white/5 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8"

                >

                  <Icon

                    className="text-yellow-400"

                    size={48}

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

            {/* CONTENT STRATEGY */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">
            Content Strategy
          </h2>

          <p className="text-center text-gray-400 mt-8 max-w-3xl mx-auto">
            We create strategic content designed to increase engagement,
            followers and business inquiries.
          </p>

          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mt-20">

            {[
              "Content Calendar",
              "Professional Reels",
              "Creative Designs",
              "Story Marketing",
              "Trending Content",
              "Brand Identity",
              "Audience Engagement",
              "Monthly Planning",
            ].map((item,index)=>(

              <motion.div

                key={item}

                whileHover={{y:-10}}

                className="bg-white/5 backdrop-blur-xl border border-yellow-400/20 rounded-3xl p-8"

              >

                <div className="text-yellow-400 text-5xl font-black">

                  0{index+1}

                </div>

                <h3 className="text-2xl font-bold mt-8">

                  {item}

                </h3>

                <p className="text-gray-400 mt-5 leading-8">

                  Professional strategy built for sustainable social media growth.

                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* OUR PROCESS */}

      <section className="py-24 bg-neutral-950">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">

            Our Growth Process

          </h2>

          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mt-20">

            {[
              "Brand Research",
              "Competitor Analysis",
              "Content Planning",
              "Creative Design",
              "Video Editing",
              "Posting Schedule",
              "Paid Campaigns",
              "Performance Tracking",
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

                  Every campaign is optimized to maximize engagement,
                  reach and business conversions.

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

            Social Media Packages

          </h2>

          <div className="grid lg:grid-cols-3 gap-10 mt-20">

            {[
              {
                title:"Starter",
                price:"₹8,999",
                features:[
                  "12 Posts",
                  "8 Stories",
                  "Basic Reels",
                  "Monthly Report",
                  "Community Support",
                ],
              },
              {
                title:"Growth",
                price:"₹18,999",
                features:[
                  "20 Posts",
                  "16 Reels",
                  "Professional Branding",
                  "Meta Ads",
                  "Analytics",
                ],
              },
              {
                title:"Enterprise",
                price:"Custom",
                features:[
                  "Unlimited Content",
                  "Daily Stories",
                  "Influencer Strategy",
                  "Advanced Ads",
                  "Dedicated Manager",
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

                  Get Started

                </button>
                </Link>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* ANALYTICS */}

      <section className="py-24 bg-neutral-950">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">

            Monthly Performance Tracking

          </h2>

          <div className="grid lg:grid-cols-3 gap-8 mt-20">

            {[
              "Reach Analysis",
              "Follower Growth",
              "Engagement Reports",
              "Lead Tracking",
              "Ad Performance",
              "ROI Reports",
            ].map((item)=>(

              <motion.div

                key={item}

                whileHover={{scale:1.03}}

                className="bg-white/5 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8"

              >

                <BarChart3

                  size={45}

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

            {/* WHY PRIMETECH */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">
            Why Choose PrimeTech?
          </h2>

          <p className="text-center text-gray-400 mt-8 max-w-3xl mx-auto">
            We don't just post content—we build brands that attract customers,
            generate leads and create long-term business growth.
          </p>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-20">

            {[
              "Professional Content Strategy",
              "High-Converting Reels",
              "Business Focused Marketing",
              "Premium Graphic Design",
              "Monthly Growth Reports",
              "Dedicated Account Manager",
            ].map((item) => (

              <motion.div
                key={item}
                whileHover={{ y: -10 }}
                className="bg-white/5 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8"
              >
                <CheckCircle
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

      {/* FAQ */}

      <section className="py-24 bg-neutral-950">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">
            Frequently Asked Questions
          </h2>

          <div className="space-y-8 mt-20">

            {[
              {
                q: "Which social media platforms do you manage?",
                a: "We manage Instagram, Facebook, LinkedIn, X (Twitter) and other platforms based on your business needs.",
              },
              {
                q: "Do you create reels and videos?",
                a: "Yes. We create engaging reels, promotional videos and short-form content optimized for maximum reach.",
              },
              {
                q: "Do you run Meta Ads?",
                a: "Absolutely. We create and optimize Meta advertising campaigns focused on leads, sales and brand awareness.",
              },
              {
                q: "Will I receive monthly reports?",
                a: "Yes. Every month you'll receive detailed analytics covering reach, engagement, follower growth and campaign performance.",
              },
              {
                q: "Can you manage everything for my business?",
                a: "Yes. PrimeTech offers complete social media management, including strategy, content creation, posting and optimization.",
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

      {/* FINAL CTA */}

      <section
        className="relative py-32 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.82),rgba(0,0,0,.90)),url('https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1800&q=80')",
        }}
      >

        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-6xl md:text-7xl font-black mt-10 leading-tight">

            Ready To Build
            <br />

            <span className="text-yellow-400">
              Your Brand Online?
            </span>

          </h2>

          <p className="text-gray-300 text-xl mt-10 leading-9">

            Grow your audience, increase engagement and turn followers
            into paying customers with PrimeTech's premium social media
            marketing services.

          </p>

          <div className="flex justify-center gap-6 mt-14 flex-wrap">

            <Link
              href="/contact"
              className="bg-yellow-400 text-black px-10 py-5 rounded-xl font-bold hover:scale-105 transition"
            >
              Book Free Strategy Call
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