"use client";
import Image from "next/image";
import logo from "./logo.png";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50">

      <div className="bg-black/90 backdrop-blur-xl border-b border-yellow-500/10">

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

          <div className="h-20 lg:h-24 flex items-center justify-between">
{/* Logo */}
<Link
  href="/"
  className="
    group
    flex items-center
    rounded-xl
    border border-yellow-500/40
    bg-black/50
    backdrop-blur-lg
    px-3 sm:px-4 md:px-5
    py-2
    transition-all duration-300
    hover:border-yellow-400
    hover:shadow-[0_0_30px_rgba(250,204,21,0.30)]
"
>
  <Image
    src={logo}
    alt="PrimeTech Logo"
    width={200}
    height={75}
    priority
    className="
      w-[120px]
      sm:w-[150px]
      md:w-[180px]
      lg:w-[200px]
      h-auto
      transition-transform
      duration-300
      group-hover:scale-105
    "
  />
</Link>

            {/* Desktop Navigation */}

            <nav className="hidden lg:flex items-center gap-12 font-medium text-white">

              <Link
                href="/"
                className="hover:text-yellow-400 transition duration-300"
              >
                HOME
              </Link>

              <Link
                href="/services"
                className="hover:text-yellow-400 transition duration-300"
              >
                SERVICES
              </Link>

              <Link
                href="/portfolio"
                className="hover:text-yellow-400 transition duration-300"
              >
                PORTFOLIO
              </Link>

              <Link
                href="/contact"
                className="hover:text-yellow-400 transition duration-300"
              >
                CONTACT
              </Link>

            </nav>
                        {/* Desktop Book Call Button */}

            <Link
              href="/contact"
              className="
              hidden
              lg:inline-flex
              relative
              overflow-hidden
              group
              bg-yellow-400
              text-black
              px-8
              py-4
              rounded-md
              font-bold
              transition-all
              duration-300
              hover:scale-105
              "
            >

              <span className="absolute inset-0 bg-yellow-300 scale-0 group-hover:scale-100 transition-transform duration-300 rounded-md"></span>

              <span className="relative z-10">
                BOOK CALL
              </span>

            </Link>

            {/* Mobile Menu Button */}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="
              lg:hidden
              text-white
              p-2
              rounded-lg
              hover:bg-white/10
              transition
              "
            >

              {menuOpen ? (
                <X size={30} />
              ) : (
                <Menu size={30} />
              )}

            </button>

          </div>

        </div>

      </div>
            {/* ========================= */}
      {/* MOBILE MENU */}
      {/* ========================= */}

      {menuOpen && (

        <div className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-yellow-400/20">

          <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col gap-6">

            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="text-lg font-semibold hover:text-yellow-400 transition"
            >
              HOME
            </Link>

            <Link
              href="/services"
              onClick={() => setMenuOpen(false)}
              className="text-lg font-semibold hover:text-yellow-400 transition"
            >
              SERVICES
            </Link>

            <Link
              href="/portfolio"
              onClick={() => setMenuOpen(false)}
              className="text-lg font-semibold hover:text-yellow-400 transition"
            >
              PORTFOLIO
            </Link>

            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="text-lg font-semibold hover:text-yellow-400 transition"
            >
              CONTACT
            </Link>

            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="
              mt-4
              bg-yellow-400
              text-black
              text-center
              py-4
              rounded-lg
              font-bold
              hover:bg-yellow-300
              transition
              "
            >
              BOOK CALL
            </Link>

          </div>

        </div>

      )}
          </header>
  );
}