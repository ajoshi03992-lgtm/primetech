"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Briefcase,
  Globe,
  Star,
} from "lucide-react";

export default function PortfolioPage() {
  return (
    <main className="bg-black text-white overflow-hidden">

      {/* HERO */}

      <section
        className="relative min-h-[90vh] md:min-h-screen flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.80),rgba(0,0,0,.88)),url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2000')",
        }}
      >

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full">

          <motion.p

            initial={{opacity:0,y:30}}
            animate={{opacity:1,y:0}}
            transition={{duration:.6}}

            className="uppercase tracking-[8px] text-yellow-400 font-semibold"

          >

            OUR PORTFOLIO

          </motion.p>

          <motion.h1

            initial={{opacity:0,y:30}}
            animate={{opacity:1,y:0}}
            transition={{delay:.2,duration:.8}}

            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mt-6 md:mt-8 leading-tight"
          >

            We Don't Build
            <br/>

            <span className="text-yellow-400">

              Websites.

            </span>

            <br/>

            We Build Businesses.

          </motion.h1>

          <motion.p

            initial={{opacity:0}}
            animate={{opacity:1}}
            transition={{delay:.4}}

           className="max-w-3xl text-base sm:text-lg md:text-xl text-gray-300 mt-8 leading-7 md:leading-9"

          >

            Explore premium websites,
            restaurant growth projects,
            branding systems,
            SEO transformations
            and automation solutions delivered by PrimeTech.

          </motion.p>

          <motion.div

            initial={{opacity:0,y:30}}
            animate={{opacity:1,y:0}}
            transition={{delay:.5}}

            className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-10 md:mt-14"

          >

            <Link

              href="/contact"

              className="w-full sm:w-auto text-center bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold hover:scale-105 transition"
            >

              Start Your Project

            </Link>

            <Link

              href="/services"

              className="border border-yellow-400 px-10 py-5 rounded-xl hover:bg-yellow-400 hover:text-black transition"

            >

              View Services

            </Link>

          </motion.div>

        </div>

      </section>



      {/* COMPANY STATS */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {[
              {
                icon:<Globe size={42}/>,
                number:"50+",
                title:"Projects Completed"
              },

              {
                icon:<Briefcase size={42}/>,
                number:"20+",
                title:"Business Clients"
              },

              {
                icon:<Award size={42}/>,
                number:"100%",
                title:"Client Satisfaction"
              },

              {
                icon:<Star size={42}/>,
                number:"5★",
                title:"Average Rating"
              }

            ].map((item,index)=>(

              <motion.div

                key={index}

                whileHover={{
                  y:-10,
                  scale:1.03
                }}

                className="bg-white/5 backdrop-blur-xl border border-yellow-400/20 rounded-3xl p-10 text-center"

              >

                <div className="flex justify-center text-yellow-400">

                  {item.icon}

                </div>

                <h2 className="text-6xl font-black mt-8">

                  {item.number}

                </h2>

                <p className="text-gray-400 mt-4">

                  {item.title}

                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>
            {/* ========================= */}
      {/* FEATURED PROJECTS */}
      {/* ========================= */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
          >

            <p className="uppercase tracking-[6px] text-yellow-400 text-center">
              Featured Work
            </p>

            <h2 className="text-6xl font-black text-center mt-5">
              What We Build
            </h2>

            <p className="text-center text-gray-400 max-w-3xl mx-auto mt-6">
              Every project is designed with performance,
              premium UI, scalability and business growth in mind.
            </p>

          </motion.div>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-20">

            {[
              {
                title: "Website Development",
                desc: "Premium business websites, company profiles, portfolios and ecommerce stores.",
                link: "/services/website-development"
              },

              {
                title: "Restaurant Growth",
                desc: "Complete restaurant digital growth with Swiggy, Zomato, Google and websites.",
                link: "/services/restaurant-growth"
              },

              {
                title: "Brand Identity",
                desc: "Logo, brand guidelines, premium visual identity and business positioning.",
                link: "/services/branding"
              },

              {
                title: "SEO Optimization",
                desc: "Rank higher on Google with technical SEO and local business optimisation.",
                link: "/services/seo"
              },

              {
                title: "Business Automation",
                desc: "Automate enquiries, CRM, WhatsApp and business workflow.",
                link: "/services/automation"
              },

              {
                title: "Social Media Growth",
                desc: "Instagram, Facebook and LinkedIn growth with premium branding.",
                link: "/services/social-media"
              }

            ].map((project, index) => (

              <motion.div

                key={index}

                initial={{ opacity:0, y:40 }}

                whileInView={{ opacity:1, y:0 }}

                transition={{ duration:.6, delay:index*.1 }}

                viewport={{ once:true }}

                whileHover={{
                  y:-12,
                  scale:1.02
                }}

                className="relative overflow-hidden rounded-3xl border border-yellow-400/20 bg-white/5 backdrop-blur-xl p-8"

              >

                <div className="absolute top-0 left-0 w-full h-1 bg-yellow-400"></div>

                <div className="w-20 h-20 rounded-2xl bg-yellow-400/10 flex items-center justify-center text-4xl mb-8">

                  💼

                </div>

                <h3 className="text-3xl font-black">

                  {project.title}

                </h3>

                <p className="text-gray-400 leading-8 mt-5">

                  {project.desc}

                </p>

                <div className="flex gap-4 mt-10">

                  <Link
                    href={project.link}
                    className="bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold hover:scale-105 transition"
                  >
                    Explore
                  </Link>

                  <Link
                    href="/contact"
                    className="border border-yellow-400 px-6 py-3 rounded-xl hover:bg-yellow-400 hover:text-black transition"
                  >
                    Get Started
                  </Link>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>
            {/* ========================= */}
      {/* CASE STUDIES */}
      {/* ========================= */}

      <section className="py-24 bg-white/[0.02]">

        <div className="max-w-7xl mx-auto px-6">

          <motion.div
            initial={{ opacity:0, y:40 }}
            whileInView={{ opacity:1, y:0 }}
            transition={{ duration:.8 }}
            viewport={{ once:true }}
          >

            <p className="uppercase tracking-[6px] text-yellow-400 text-center">
              Success Stories
            </p>

            <h2 className="text-6xl font-black text-center mt-5">
              Featured Case Studies
            </h2>

            <p className="text-center text-gray-400 max-w-3xl mx-auto mt-6">
              Every business has different goals.
              We create solutions that generate measurable growth.
            </p>

          </motion.div>

          <div className="space-y-12 mt-20">

            {[
  {
    company: "Restaurant Website",
    industry: "Food & Restaurant",
    result: "+240% Online Orders",
    tech: "Next.js • SEO • Google Business • Swiggy",
    desc: "Premium restaurant website with online menu, WhatsApp ordering, Google Maps integration and SEO optimization.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2000",
  },

  {
    company: "Corporate Business Website",
    industry: "Business",
    result: "+180% Lead Generation",
    tech: "Next.js • Branding • Automation",
    desc: "Modern company profile website focused on premium branding and high conversion.",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2000",
  },

  {
    company: "E-Commerce Store",
    industry: "Retail",
    result: "+320% Sales Growth",
    tech: "React • Payment Gateway • Dashboard",
    desc: "Full ecommerce solution with premium UI, product management and payment integration.",
    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=2000",
  },
].map((project,index)=>(

              <motion.div

                key={index}

                initial={{opacity:0,y:40}}

                whileInView={{opacity:1,y:0}}

                transition={{
                  duration:.7,
                  delay:index*.15
                }}

                viewport={{once:true}}

                whileHover={{
                  scale:1.01
                }}

                className="rounded-3xl border border-yellow-400/20 bg-white/5 backdrop-blur-xl overflow-hidden"

              >

                <div className="grid lg:grid-cols-2">

                  <div
  className="min-h-[350px] bg-cover bg-center transition-all duration-500 hover:scale-105"
  style={{
    backgroundImage: `url(${project.image})`,
  }}
/>

                  <div className="p-12">

                    <span className="inline-block bg-yellow-400/10 text-yellow-400 px-4 py-2 rounded-full">

                      {project.industry}

                    </span>

                    <h3 className="text-4xl font-black mt-8">

                      {project.company}

                    </h3>

                    <p className="text-gray-400 leading-8 mt-6">

                      {project.desc}

                    </p>

                    <div className="mt-8 space-y-4">

                      <div>

                        <span className="text-yellow-400 font-bold">

                          Result :

                        </span>

                        <span className="text-gray-300 ml-2">

                          {project.result}

                        </span>

                      </div>

                      <div>

                        <span className="text-yellow-400 font-bold">

                          Tech :

                        </span>

                        <span className="text-gray-300 ml-2">

                          {project.tech}

                        </span>

                      </div>

                    </div>

                    <div className="flex flex-wrap gap-5 mt-10">

                      <Link
                        href="/contact"
                        className="bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold hover:scale-105 transition"
                      >
                        Start Similar Project
                      </Link>

                      <Link
                        href="/services"
                        className="border border-yellow-400 px-8 py-4 rounded-xl hover:bg-yellow-400 hover:text-black transition"
                      >
                        View Service
                      </Link>

                    </div>

                  </div>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>
            {/* ========================= */}
      {/* PROJECT GALLERY */}
      {/* ========================= */}

      <section className="py-28">

        <div className="max-w-7xl mx-auto px-6">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
          >

            <p className="uppercase tracking-[6px] text-yellow-400 text-center">
              Project Gallery
            </p>

            <h2 className="text-6xl font-black text-center mt-5">
              Recent Work
            </h2>

            <p className="text-gray-400 text-center max-w-3xl mx-auto mt-6">
              Explore some of our latest premium digital solutions built
              for modern businesses.
            </p>

          </motion.div>

          {/* FILTERS */}

          <div className="flex flex-wrap justify-center gap-4 mt-16">

            {[
              "All",
              "Websites",
              "Restaurant",
              "Branding",
              "SEO",
              "Automation"
            ].map((item, index) => (

              <button
                key={index}
                className="px-7 py-3 rounded-full border border-yellow-400/30 hover:bg-yellow-400 hover:text-black duration-300"
              >
                {item}
              </button>

            ))}

          </div>

          {/* PROJECT GRID */}

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-20">

            {[
              {
                title: "Corporate Website",
                category: "Website",
                image:
                  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2000"
              },

              {
                title: "Restaurant Landing Page",
                category: "Restaurant",
                image:
                  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2000"
              },

              {
                title: "Luxury Brand Identity",
                category: "Branding",
                image:
                  "https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=2000"
              },

              {
                title: "SEO Growth Project",
                category: "SEO",
                image:
                  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2000"
              },

              {
                title: "Business Dashboard",
                category: "Automation",
                image:
                  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000"
              },

              {
                title: "Premium Ecommerce",
                category: "Website",
                image:
                  "https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=2000"
              }

            ].map((project, index) => (

              <motion.div

                key={index}

                initial={{ opacity: 0, y: 40 }}

                whileInView={{ opacity: 1, y: 0 }}

                transition={{
                  duration: .6,
                  delay: index * .08
                }}

                whileHover={{
                  y: -12
                }}

                viewport={{ once: true }}

                className="group overflow-hidden rounded-3xl bg-white/5 border border-yellow-400/20"

              >

                <div className="relative overflow-hidden">

                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-72 object-cover group-hover:scale-110 duration-700"
                  />

                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 duration-500 flex items-center justify-center">

                    <Link
                      href="/contact"
                      className="bg-yellow-400 text-black px-7 py-3 rounded-xl font-bold"
                    >
                      Start Similar Project
                    </Link>

                  </div>

                </div>

                <div className="p-8">

                  <span className="text-yellow-400 text-sm uppercase tracking-widest">

                    {project.category}

                  </span>

                  <h3 className="text-3xl font-black mt-4">

                    {project.title}

                  </h3>

                  <div className="flex gap-4 mt-8">

                    <Link
                      href="/contact"
                      className="bg-yellow-400 text-black px-5 py-3 rounded-xl font-bold hover:scale-105 duration-300"
                    >
                     Get Start 
                    </Link>

                    <Link
                      href="/services"
                      className="border border-yellow-400 px-5 py-3 rounded-xl hover:bg-yellow-400 hover:text-black duration-300"
                    >
                      View Details
                    </Link>

                  </div>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>
            {/* ========================= */}
      {/* WHY CHOOSE PRIMETECH */}
      {/* ========================= */}

      <section className="py-28 bg-white/[0.02]">

        <div className="max-w-7xl mx-auto px-6">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
          >

            <p className="uppercase tracking-[6px] text-yellow-400 text-center">
              Why PrimeTech
            </p>

            <h2 className="text-6xl font-black text-center mt-5">
              Why Businesses Choose Us
            </h2>

            <p className="text-gray-400 text-center max-w-3xl mx-auto mt-6">
              We don't just create beautiful websites.
              We build digital systems that generate leads,
              increase conversions and grow businesses.
            </p>

          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 mt-20">

            {[
              {
                title:"Premium UI/UX",
                desc:"Modern interfaces designed to impress visitors and convert them into customers.",
                icon:"🎨"
              },
              {
                title:"Fast Performance",
                desc:"Optimized websites with high speed, SEO and excellent Core Web Vitals.",
                icon:"⚡"
              },
              {
                title:"Business Growth",
                desc:"Strategies focused on lead generation and long-term business scaling.",
                icon:"📈"
              },
              {
                title:"Automation",
                desc:"WhatsApp, CRM, enquiry forms and workflow automation.",
                icon:"🤖"
              },
              {
                title:"SEO Ready",
                desc:"Technical SEO, Local SEO and Google optimization included.",
                icon:"🔍"
              },
              {
                title:"Premium Support",
                desc:"Continuous support and improvements after project delivery.",
                icon:"💎"
              }

            ].map((item,index)=>(

              <motion.div

                key={index}

                initial={{opacity:0,y:30}}

                whileInView={{opacity:1,y:0}}

                transition={{
                  duration:.6,
                  delay:index*.08
                }}

                whileHover={{
                  y:-10,
                  scale:1.02
                }}

                viewport={{once:true}}

                className="rounded-3xl bg-white/5 border border-yellow-400/20 backdrop-blur-xl p-10"

              >

                <div className="text-6xl">

                  {item.icon}

                </div>

                <h3 className="text-3xl font-black mt-8">

                  {item.title}

                </h3>

                <p className="text-gray-400 leading-8 mt-5">

                  {item.desc}

                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>


      {/* ========================= */}
      {/* TECHNOLOGIES */}
      {/* ========================= */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <motion.div
            initial={{opacity:0,y:30}}
            whileInView={{opacity:1,y:0}}
            transition={{duration:.8}}
            viewport={{once:true}}
          >

            <p className="uppercase tracking-[6px] text-yellow-400 text-center">
              Technology Stack
            </p>

            <h2 className="text-6xl font-black text-center mt-5">
              Technologies We Use
            </h2>

          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 mt-20">

            {[
              "Next.js",
              "React",
              "TypeScript",
              "Tailwind CSS",
              "Node.js",
              "Express",
              "MongoDB",
              "PostgreSQL",
              "Firebase",
              "Framer Motion",
              "Vercel",
              "GitHub"
            ].map((tech,index)=>(

              <motion.div

                key={index}

                whileHover={{
                  scale:1.08,
                  y:-6
                }}

                className="rounded-2xl border border-yellow-400/20 bg-white/5 backdrop-blur-xl py-8 text-center font-bold"

              >

                {tech}

              </motion.div>

            ))}

          </div>

        </div>

      </section>

            {/* ========================= */}
      {/* TESTIMONIALS */}
      {/* ========================= */}

      <section className="py-28 bg-white/[0.02]">

        <div className="max-w-7xl mx-auto px-6">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
          >

            <p className="uppercase tracking-[6px] text-yellow-400 text-center">
              Testimonials
            </p>

            <h2 className="text-6xl font-black text-center mt-5">
              What Clients Say
            </h2>

          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 mt-20">

            {[
              {
                name:"Restaurant Owner",
                review:"PrimeTech transformed our restaurant with a premium website and online ordering system."
              },
              {
                name:"Business Founder",
                review:"Professional team, beautiful UI and excellent support throughout the project."
              },
              {
                name:"Startup CEO",
                review:"Highly recommended. They understand business goals, not just web development."
              }

            ].map((item,index)=>(

              <motion.div

                key={index}

                whileHover={{
                  y:-8,
                  scale:1.02
                }}

                className="rounded-3xl bg-white/5 border border-yellow-400/20 backdrop-blur-xl p-10"

              >

                <div className="text-yellow-400 text-3xl">

                  ★★★★★

                </div>

                <p className="text-gray-300 leading-8 mt-6">

                  "{item.review}"

                </p>

                <h3 className="text-2xl font-bold mt-8">

                  {item.name}

                </h3>

              </motion.div>

            ))}

          </div>

        </div>

      </section>


      {/* ========================= */}
      {/* FINAL CTA */}
      {/* ========================= */}

      <section
        className="py-32 relative bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.85),rgba(0,0,0,.90)),url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2000')"
        }}
      >

        <div className="max-w-5xl mx-auto px-6 text-center">

          <motion.h2

            initial={{opacity:0,y:30}}
            whileInView={{opacity:1,y:0}}
            transition={{duration:.8}}
            viewport={{once:true}}

            className="text-6xl md:text-7xl font-black"

          >

            Ready To Build
            <span className="text-yellow-400">

              {" "}Something Amazing?

            </span>

          </motion.h2>

          <p className="text-gray-300 text-xl mt-8 leading-9">

            Whether you need a premium website,
            restaurant growth,
            branding,
            automation or complete digital transformation,
            PrimeTech is ready to help.

          </p>

          <div className="flex flex-wrap justify-center gap-6 mt-14">

            <Link
              href="/contact"
              className="bg-yellow-400 text-black px-10 py-5 rounded-xl font-bold hover:scale-105 transition"
            >
              Start Your Project
            </Link>

            <Link
              href="/services"
              className="border border-yellow-400 px-10 py-5 rounded-xl hover:bg-yellow-400 hover:text-black transition"
            >
              Explore Services
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}