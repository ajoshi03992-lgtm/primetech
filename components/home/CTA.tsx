"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-32">

      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          className="
          relative
          overflow-hidden
          rounded-[40px]
          border
          border-yellow-500/20
          bg-gradient-to-br
          from-[#111]
          via-[#181818]
          to-black
          p-16
          text-center
          "
        >

          <div className="absolute -top-32 -left-32 h-72 w-72 rounded-full bg-yellow-500/10 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 h-72 w-72 rounded-full bg-yellow-500/10 blur-3xl" />

          <p className="text-yellow-500 uppercase tracking-[6px]">
            Ready To Scale?
          </p>

          <h2 className="text-6xl lg:text-7xl font-black mt-6 leading-tight">
            Let's Build Your
            <br />
            Next Growth System
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto mt-8 text-xl leading-9">
            Websites, Restaurant Growth, Branding,
            Automation and Digital Marketing —
            everything your business needs under one roof.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mt-14">

            <a
              href="#contact"
              className="
              bg-yellow-500
              text-black
              font-bold
              px-10
              py-5
              rounded-xl
              flex
              items-center
              gap-3
              hover:scale-105
              duration-300
              "
            >
              Book Free Consultation
              <ArrowRight size={22} />
            </a>

            <a
              href="https://wa.me/919209348807"
              target="_blank"
              className="
              border
              border-yellow-500
              text-yellow-500
              px-10
              py-5
              rounded-xl
              font-bold
              flex
              items-center
              gap-3
              hover:bg-yellow-500
              hover:text-black
              duration-300
              "
            >
              <MessageCircle size={22} />
              WhatsApp Us
            </a>

            <a
              href="tel:+919209348807"
              className="
              border
              border-white/20
              px-10
              py-5
              rounded-xl
              flex
              items-center
              gap-3
              hover:border-yellow-500
              duration-300
              "
            >
              <Phone size={22} />
              Call Now
            </a>

          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-20">

            <div className="glass rounded-2xl p-8">
              <h3 className="text-5xl font-black text-yellow-500">
                24H
              </h3>
              <p className="text-gray-400 mt-3">
                Average Response Time
              </p>
            </div>

            <div className="glass rounded-2xl p-8">
              <h3 className="text-5xl font-black text-yellow-500">
                100%
              </h3>
              <p className="text-gray-400 mt-3">
                Custom Strategy
              </p>
            </div>

            <div className="glass rounded-2xl p-8">
              <h3 className="text-5xl font-black text-yellow-500">
                ROI
              </h3>
              <p className="text-gray-400 mt-3">
                Business Growth Focus
              </p>
            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}