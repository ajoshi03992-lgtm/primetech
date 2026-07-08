"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  Store,
  Utensils,
  MapPin,
  Smartphone,
  TrendingUp,
  Star,
  MessageCircle,
  Camera,
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Store,
    title: "Swiggy & Zomato Optimization",
    desc: "Increase visibility, improve ranking and receive more online orders.",
  },
  {
    icon: MapPin,
    title: "Google Business Profile",
    desc: "Rank higher locally with a fully optimized Google Business Profile.",
  },
  {
    icon: Smartphone,
    title: "Instagram Growth",
    desc: "Professional content strategy to attract more customers.",
  },
  {
    icon: Camera,
    title: "Food Photography",
    desc: "Premium food photography that increases conversions.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Ordering",
    desc: "Direct ordering system without third-party commissions.",
  },
  {
    icon: TrendingUp,
    title: "Restaurant Marketing",
    desc: "Complete digital marketing focused on increasing revenue.",
  },
];

const results = [
  "More Online Orders",
  "Higher Google Ranking",
  "Better Customer Reviews",
  "Repeat Customers",
  "Brand Awareness",
  "Revenue Growth",
];

const packages = [
  {
    title: "Restraurant Launch",
    price: "₹7,999",
    features: [
      "Google Business Setup",
      "Basic SEO",
      "Swiggy Setup",
      "Zomato Setup",
      "Menu Digitization",
      "Insta Business Setup",
      "Whatsapp Business Setup",
      "5 Promotional Banners",
      "1 Month Support",
    ],
  },
  {
    title: "Restraurant Growth",
    price: "₹11,999",
    features: [
      "Everything In Starter",
      "Instagram Set-up",
      "Premium Restaurant Website",
      "Google maps intigration",
      "QR Menu Set-up",
      "Online Website Menu",
      "10 Marketing Creative Banners",
      "Local SEO",
      "30 days Support",
      
    ],
  },
  {
    title: "RestraurantPerformance",
    price: "4,999",
    features: [
      "Swiggy Setup Management",
      "Zomato Setup Management",
      "Menu & Offer Updates",
      "Google Business Posting",
      "Priority Support",
      "Monthly Meeting",
      "Valid For 60days",
      "Seo Management",
      "Growth Report"
    ],
  },
];

export default function RestaurantGrowthPage() {
  return (
    <main className="text-white">

      {/* HERO */}

      <section
        className="relative min-h-screen flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.72),rgba(0,0,0,.84)),url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=80')",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="uppercase tracking-[8px] text-yellow-400"
          >
            Restaurant Growth Partner
          </motion.p>

          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-7xl md:text-8xl font-black mt-8 leading-tight"
          >
            Grow Your
            <br />
            Restaurant
            <span className="text-yellow-400">
              {" "}Online
            </span>
          </motion.h1>

          <p className="max-w-3xl text-xl text-gray-300 mt-10 leading-9">
            We help restaurants increase online orders through
            Swiggy & Zomato optimization,
            Google Business,
            Instagram marketing,
            websites,
            local SEO and complete restaurant branding.
          </p>

          <div className="flex gap-6 mt-12 flex-wrap">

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
              View Success Stories

              <ArrowRight size={20}/>
            </Link>

          </div>

        </div>
      </section>

      {/* SERVICES */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-6xl font-black text-center">
            Restaurant Growth Services
          </h2>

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

              );

            })}

          </div>

        </div>

      </section>

            {/* GROWTH PROCESS */}

      <section className="py-24 bg-neutral-950">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">
            Our Growth Process
          </h2>

          <p className="text-center text-gray-400 mt-8 max-w-3xl mx-auto">
            Every restaurant follows a proven roadmap that focuses on
            visibility, customer acquisition and long-term revenue growth.
          </p>

          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mt-20">

            {[
              "Restaurant Audit",
              "Competitor Research",
              "Brand Optimization",
              "Google Business",
              "Swiggy & Zomato Setup",
              "Instagram Growth",
              "Paid Marketing",
              "Monthly Scaling",
            ].map((step, index) => (

              <motion.div
                key={step}
                whileHover={{ y: -10 }}
                className="bg-white/5 backdrop-blur-xl border border-yellow-400/20 rounded-3xl p-8"
              >

                <div className="text-5xl font-black text-yellow-400">
                  0{index + 1}
                </div>

                <h3 className="text-2xl font-bold mt-8">
                  {step}
                </h3>

                <p className="text-gray-400 mt-6 leading-8">
                  A structured growth strategy focused on increasing
                  online visibility, orders and customer retention.
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* RESULTS */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">
            Expected Results
          </h2>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-20">

            {results.map((item) => (

              <motion.div
                key={item}
                whileHover={{ scale: 1.04 }}
                className="bg-white/5 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8 flex items-center gap-5"
              >

                <TrendingUp
                  className="text-yellow-400"
                  size={40}
                />

                <h3 className="text-2xl font-bold">
                  {item}
                </h3>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* PACKAGES */}

      <section className="py-24 bg-neutral-950">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">
            Restaurant Growth Packages
          </h2>

          <div className="grid lg:grid-cols-3 gap-10 mt-20">

            {packages.map((pkg) => (

              <motion.div
                key={pkg.title}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="bg-white/5 backdrop-blur-xl rounded-3xl border border-yellow-400/20 p-10"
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
                <button className="w-full mt-10 py-4 rounded-xl bg-yellow-400 text-black font-bold hover:scale-105 transition">

                  Choose Package

                </button>
                </Link>
              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* WHY PRIMETECH */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">
            Why PrimeTech?
          </h2>

          <div className="grid lg:grid-cols-3 gap-8 mt-20">

            {[
              "Restaurant Industry Experts",
              "Revenue Focused Strategy",
              "Dedicated Growth Partner",
              "Google & Local SEO",
              "Monthly Performance Reports",
              "Priority Support",
            ].map((item) => (

              <motion.div
                key={item}
                whileHover={{ y: -10 }}
                className="bg-white/5 backdrop-blur-xl rounded-3xl border border-yellow-500/20 p-8"
              >

                <Star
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

      <section className="py-24 bg-neutral-950">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">
            Frequently Asked Questions
          </h2>

          <div className="space-y-8 mt-20">

            {[
              {
                q: "How long does it take to see results?",
                a: "Most restaurants notice better visibility and customer engagement within the first month. Long-term growth depends on consistency and competition.",
              },
              {
                q: "Do you manage Swiggy & Zomato?",
                a: "Yes. We optimize listings, menus, images, pricing strategies and overall performance to improve discoverability.",
              },
              {
                q: "Can you grow our Instagram page?",
                a: "Absolutely. We handle content strategy, reels, branding, engagement and audience growth.",
              },
              {
                q: "Do I need a website for my restaurant?",
                a: "Yes. A professional website increases trust, improves Google rankings and enables direct customer inquiries.",
              },
              {
                q: "Do you provide monthly support?",
                a: "Yes. We offer monthly growth plans that include reporting, optimization and continuous marketing support.",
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
            "linear-gradient(rgba(0,0,0,.80),rgba(0,0,0,.88)),url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=80')",
        }}
      >

        <div className="max-w-5xl mx-auto px-6 text-center">

          <Utensils
            className="mx-auto text-yellow-400"
            size={70}
          />

          <h2 className="text-6xl md:text-7xl font-black mt-10 leading-tight">

            Ready To Grow
            <br />

            <span className="text-yellow-400">

              Your Restaurant?

            </span>

          </h2>

          <p className="text-gray-300 text-xl mt-10 leading-9">

            Let PrimeTech become your restaurant growth partner.
            We help you attract more customers, increase online
            orders and build a powerful digital brand.

          </p>

          <div className="flex justify-center gap-6 mt-14 flex-wrap">

            <Link
              href="/contact"
              className="bg-yellow-400 text-black px-10 py-5 rounded-xl font-bold hover:scale-105 transition"
            >
              Book Free Consultation
            </Link>

            <Link
              href="https://wa.me/91XXXXXXXXXX"
              className="border border-yellow-400 px-10 py-5 rounded-xl hover:bg-yellow-400 hover:text-black transition"
            >
              WhatsApp Now
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}