"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import {
  TrendingUp,
  Users,
  Globe,
  BadgeDollarSign,
} from "lucide-react";

const stats = [
  {
    icon: TrendingUp,
    value: 300,
    suffix: "%",
    title: "Lead Growth",
    description:
      "Businesses experienced significant growth after implementing our systems.",
  },
  {
    icon: Users,
    value: 500,
    suffix: "+",
    title: "Qualified Leads",
    description:
      "Generated through websites, SEO, Google Business and marketing.",
  },
  {
    icon: Globe,
    value: 120,
    suffix: "%",
    title: "Traffic Increase",
    description:
      "Higher search visibility with premium digital presence.",
  },
  {
    icon: BadgeDollarSign,
    value: 5,
    suffix: "X",
    title: "ROI Potential",
    description:
      "Growth-focused strategies designed to maximize business returns.",
  },
];

export default function Results() {
  return (
    <section id="results" className="py-32">

      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <p className="text-yellow-500 uppercase tracking-[6px] text-center">
            RESULTS
          </p>

          <h2 className="text-6xl font-black text-center mt-5">
            Growth That Speaks
          </h2>

          <p className="text-gray-400 text-center max-w-3xl mx-auto mt-6 text-lg">
            PrimeTech focuses on measurable business growth,
            not just beautiful designs.
          </p>

        </motion.div>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mt-20">

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                className="
                  bg-black/50
                  backdrop-blur-xl
                  border
                  border-yellow-500/20
                  rounded-3xl
                  p-8
                  hover:border-yellow-500
                  hover:-translate-y-2
                  duration-300
                "
              >

                <div className="
                  w-16
                  h-16
                  rounded-2xl
                  bg-yellow-500/10
                  flex
                  items-center
                  justify-center
                  mb-8
                ">
                  <Icon className="text-yellow-500" size={34} />
                </div>

                <h3 className="text-5xl font-black text-yellow-500">

                  <CountUp
                    end={item.value}
                    duration={3}
                  />

                  {item.suffix}

                </h3>

                <h4 className="text-2xl font-bold mt-5">
                  {item.title}
                </h4>

                <p className="text-gray-400 mt-5 leading-8">
                  {item.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
}