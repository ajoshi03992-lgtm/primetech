"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Restaurant Owner",
    company: "Food Business",
    review:
      "PrimeTech completely transformed our online presence. Website, Google Business and restaurant marketing helped us receive more customer inquiries.",
  },
  {
    name: "Business Owner",
    company: "Service Company",
    review:
      "Professional team with modern design approach. The website looks premium and has significantly improved our brand image.",
  },
  {
    name: "Startup Founder",
    company: "Technology Startup",
    review:
      "Excellent communication and execution. PrimeTech focused on business growth rather than only delivering a website.",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-32">

      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
        >

          <p className="text-yellow-500 uppercase tracking-[6px] text-center">
            Testimonials
          </p>

          <h2 className="text-6xl font-black text-center mt-5">
            What Our Clients Say
          </h2>

          <p className="text-center text-gray-400 max-w-3xl mx-auto mt-6">
            We focus on long-term business growth, premium execution and
            measurable results.
          </p>

        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mt-20">

          {reviews.map((item, index) => (

            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: .6,
                delay: index * .15,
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
                transition-all
                duration-300
              "
            >

              <Quote
                className="text-yellow-500 mb-6"
                size={40}
              />

              <div className="flex gap-1 mb-6">

                {[...Array(5)].map((_, i) => (

                  <Star
                    key={i}
                    size={18}
                    fill="#F5B800"
                    color="#F5B800"
                  />

                ))}

              </div>

              <p className="text-gray-300 leading-8">
                "{item.review}"
              </p>

              <div className="mt-10">

                <h3 className="text-2xl font-bold">
                  {item.name}
                </h3>

                <p className="text-yellow-500 mt-2">
                  {item.company}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}