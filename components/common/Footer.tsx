"use client";

import Link from "next/link";
import {
  ArrowUp,
  Mail,
  Phone,
  MapPin,
  Globe,
} from "lucide-react";

export default function Footer() {
  const scrollTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer
      className="relative border-t border-yellow-500/20 bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,.90), rgba(0,0,0,.92)), url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80')",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">

          {/* Company */}
          <div>
            <h2 className="text-4xl font-black">
              <span className="text-white">Prime</span>
              <span className="text-yellow-400">Tech</span>
            </h2>

            <p className="text-gray-400 mt-6 leading-8">
              Premium Growth Partner helping businesses scale through
              Websites, Branding, SEO, Automation and Restaurant Growth.
            </p>

            <div className="flex gap-4 mt-8">
              <a
                href="#"
                className="w-12 h-12 rounded-full border border-yellow-500/30 flex items-center justify-center hover:bg-yellow-400 hover:text-black transition"
              >
                <Globe size={20} />
              </a>

              <a
                href="mailto:primtech0822@gmail.com"
                className="w-12 h-12 rounded-full border border-yellow-500/30 flex items-center justify-center hover:bg-yellow-400 hover:text-black transition"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6">
              Services
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li>
                <Link href="/services/website-development">
                  Website Development
                </Link>
              </li>

              <li>
                <Link href="/services/restaurant-growth">
                  Restaurant Growth
                </Link>
              </li>

              <li>
                <Link href="/services/seo">
                  SEO Services
                </Link>
              </li>

              <li>
                <Link href="/services/social-media">
                  Social Media Marketing
                </Link>
              </li>

              <li>
                <Link href="/services/automation">
                  Automation Systems
                </Link>
              </li>

            </ul>
          </div>

          {/* Company */}
          <div>

            <h3 className="text-xl font-bold text-white mb-6">
              Company
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li><Link href="/">Home</Link></li>

              <li><Link href="/about">About</Link></li>

              <li><Link href="/portfolio">Portfolio</Link></li>

              <li><Link href="/contact">Contact</Link></li>

            </ul>

          </div>

          {/* Contact */}
          <div>

            <h3 className="text-xl font-bold text-white mb-6">
              Contact
            </h3>

            <div className="space-y-5 text-gray-400">

              <div className="flex gap-3">
                <Phone className="text-yellow-400" size={20} />
                <span>+91 9209348807</span>
              </div>

              <div className="flex gap-3">
                <Mail className="text-yellow-400" size={20} />
                <span>primetach0822@gmail.com</span>
              </div>

              <div className="flex gap-3">
                <MapPin className="text-yellow-400" size={20} />
                <span>Pune, Maharashtra</span>
              </div>

            </div>

          </div>

        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-500">
            © 2026 PrimeTech. All Rights Reserved.
          </p>

          <button
            onClick={scrollTop}
            className="mt-6 md:mt-0 w-12 h-12 rounded-full bg-yellow-400 text-black flex items-center justify-center hover:scale-110 transition"
          >
            <ArrowUp size={20} />
          </button>

        </div>

      </div>
    </footer>
  );
}