import Link from "next/link";
import {
  ArrowUp,
  Mail,
  Phone,
  MapPin,
  Globe,
} from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="relative border-t border-yellow-500/20 bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,.90), rgba(0,0,0,.92)), url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80')",
      }}
    >

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 lg:py-20">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Company */}

          <div>

            <h2 className="text-3xl sm:text-4xl font-black">

              <span className="text-white">
                Prime
              </span>

              <span className="text-yellow-400">
                Tech
              </span>

            </h2>

            <p className="text-gray-400 mt-6 leading-8">

              Premium Growth Partner helping businesses scale with
              Websites, Branding, SEO, Automation and Restaurant Growth.

            </p>

            <div className="flex gap-4 mt-8">

              <a
                href="https://primetech.in"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-yellow-500/30 flex items-center justify-center hover:bg-yellow-400 hover:text-black transition"
              >
                <Globe size={20}/>
              </a>

              <a
                href="mailto:primetech0822@gmail.com"
                className="w-12 h-12 rounded-full border border-yellow-500/30 flex items-center justify-center hover:bg-yellow-400 hover:text-black transition"
              >
                <Mail size={20}/>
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
                <Link
                  href="/services/website-development"
                  className="hover:text-yellow-400 transition"
                >
                  Website Development
                </Link>
              </li>

              <li>
                <Link
                  href="/services/restaurant-growth"
                  className="hover:text-yellow-400 transition"
                >
                  Restaurant Growth
                </Link>
              </li>

              <li>
                <Link
                  href="/services/seo"
                  className="hover:text-yellow-400 transition"
                >
                  SEO Services
                </Link>
              </li>

              <li>
                <Link
                  href="/services/social-media"
                  className="hover:text-yellow-400 transition"
                >
                  Social Media
                </Link>
              </li>

              <li>
                <Link
                  href="/services/automation"
                  className="hover:text-yellow-400 transition"
                >
                  Automation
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

              <li>
                <Link
                  href="/"
                  className="hover:text-yellow-400 transition"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/about"
                  className="hover:text-yellow-400 transition"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  href="/portfolio"
                  className="hover:text-yellow-400 transition"
                >
                  Portfolio
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="hover:text-yellow-400 transition"
                >
                  Contact
                </Link>
              </li>

            </ul>

          </div>
                    {/* Contact */}

          <div>

            <h3 className="text-xl font-bold text-white mb-6">
              Contact
            </h3>

            <div className="space-y-5 text-gray-400">

              <a
                href="tel:+919209348807"
                className="flex items-center gap-3 hover:text-yellow-400 transition"
              >
                <Phone
                  className="text-yellow-400"
                  size={20}
                />

                <span>
                  +91 9209348807
                </span>

              </a>

              <a
                href="mailto:primetech0822@gmail.com"
                className="flex items-center gap-3 hover:text-yellow-400 transition break-all"
              >
                <Mail
                  className="text-yellow-400"
                  size={20}
                />

                <span>
                  primetech0822@gmail.com
                </span>

              </a>

              <div className="flex items-center gap-3">

                <MapPin
                  className="text-yellow-400"
                  size={20}
                />

                <span>
                  Pune, Maharashtra
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom Footer */}

        <div
          className="
          border-t
          border-white/10
          mt-16
          pt-8
          flex
          flex-col
          sm:flex-row
          justify-between
          items-center
          gap-6
          "
        >

          <p className="text-gray-500 text-center sm:text-left">
            © 2026 PrimeTech. All Rights Reserved.
          </p>

          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="
            w-12
            h-12
            rounded-full
            bg-yellow-400
            text-black
            flex
            items-center
            justify-center
            hover:scale-110
            transition
            "
          >
            <ArrowUp size={20} />
          </button>

        </div>

      </div>
          </footer>
  );
}