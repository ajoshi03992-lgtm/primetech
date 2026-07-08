"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Restaurant Growth System",
    category: "Restaurant Marketing",
    description:
      "Complete growth ecosystem including Swiggy, Zomato, Google Business Profile, social media, website and customer retention.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200",
    tags: [
      "Swiggy",
      "Zomato",
      "Google Business",
      "Website",
      "Marketing",
    ],
    link: "/services/restaurant-growth",
  },

  {
    title: "Premium Business Website",
    category: "Web Development",
    description:
      "Modern premium website with responsive design, SEO optimization and lead generation system.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200",
    tags: [
      "Next.js",
      "SEO",
      "UI/UX",
      "Performance",
    ],
    link: "/services/website-development",
  },

  {
    title: "Business Automation",
    category: "Automation",
    description:
      "CRM, WhatsApp automation, inquiry management and complete business workflow automation.",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200",
    tags: [
      "CRM",
      "Automation",
      "WhatsApp",
      "Workflow",
    ],
    link: "/services/automation",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32">

      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
        >

          <p className="text-yellow-500 uppercase tracking-[6px] text-center">
            Portfolio
          </p>

          <h2 className="text-6xl font-black text-center mt-5">
            Featured Projects
          </h2>

          <p className="text-center text-gray-400 max-w-3xl mx-auto mt-6 text-lg">
            Every project is designed with one goal:
            help businesses grow faster, generate more leads
            and build a stronger digital presence.
          </p>

        </motion.div>

        <div className="space-y-16 mt-20">

          {projects.map((project, index) => (

            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: .7, delay: index * .15 }}
              className="
                overflow-hidden
                rounded-3xl
                border
                border-yellow-500/20
                bg-black/40
                backdrop-blur-lg
              "
            >

              <div className="grid lg:grid-cols-2">

                <div className="overflow-hidden">

                  <img
                    src={project.image}
                    alt={project.title}
                    className="
                      w-full
                      h-full
                      object-cover
                      hover:scale-110
                      duration-700
                    "
                  />

                </div>

                <div className="p-12 flex flex-col justify-center">

                  <span className="text-yellow-500 uppercase tracking-widest text-sm">
                    {project.category}
                  </span>

                  <h3 className="text-5xl font-black mt-4">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 mt-8 leading-8">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-3 mt-8">

                    {project.tags.map((tag) => (

                      <span
                        key={tag}
                        className="
                          px-4
                          py-2
                          rounded-full
                          bg-yellow-500/10
                          border
                          border-yellow-500/20
                          text-yellow-400
                          text-sm
                        "
                      >
                        {tag}
                      </span>

                    ))}

                  </div>

                  <Link
                    href={project.link}
                    className="
                      mt-10
                      inline-flex
                      items-center
                      gap-3
                      bg-yellow-500
                      text-black
                      px-8
                      py-4
                      rounded-xl
                      font-bold
                      w-fit
                      hover:scale-105
                      duration-300
                    "
                  >
                    View Case Study
                    <ArrowUpRight size={20} />
                  </Link>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}