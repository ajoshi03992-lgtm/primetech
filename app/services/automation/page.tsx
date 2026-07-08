"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Workflow,
  MessageCircle,
  Mail,
  Database,
  Cpu,
  CheckCircle,
  Zap,
} from "lucide-react";

import { motion } from "framer-motion";

const services = [
  {
    icon: Bot,
    title: "AI Automation",
    desc: "Automate repetitive business tasks using AI-powered workflows.",
  },
  {
    icon: Workflow,
    title: "Business Workflow",
    desc: "Create smart workflows that save time and improve productivity.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Automation",
    desc: "Automatically reply to customers and generate leads 24/7.",
  },
  {
    icon: Mail,
    title: "Email Automation",
    desc: "Automated follow-ups, campaigns and customer nurturing.",
  },
  {
    icon: Database,
    title: "CRM Integration",
    desc: "Manage leads, customers and sales in one centralized system.",
  },
  {
    icon: Cpu,
    title: "Custom Automation",
    desc: "Tailor-made automation solutions for your business processes.",
  },
];

const stats = [
  {
    number: "80%",
    label: "Time Saved",
  },
  {
    number: "24/7",
    label: "Automation",
  },
  {
    number: "100+",
    label: "Workflows Built",
  },
  {
    number: "99%",
    label: "Accuracy",
  },
];

export default function AutomationPage() {
  return (
    <main className="text-white">

      {/* HERO */}

      <section
        className="relative min-h-screen flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.72),rgba(0,0,0,.86)),url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=80')",
        }}
      >

        <div className="max-w-7xl mx-auto px-6">

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="uppercase tracking-[8px] text-yellow-400"
          >
            Business Automation
          </motion.p>

          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-7xl md:text-8xl font-black mt-8 leading-tight"
          >
            Automate Your
            <br />
            Business With
            <span className="text-yellow-400">
              {" "}AI
            </span>
          </motion.h1>

          <p className="max-w-3xl text-xl text-gray-300 mt-10 leading-9">
            Save time, reduce manual work and increase productivity using
            intelligent automation, CRM integrations, AI workflows,
            WhatsApp automation and business process optimization.
          </p>

          <div className="flex flex-wrap gap-6 mt-12">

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
              View Projects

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

                className="bg-white/5 backdrop-blur-xl border border-yellow-400/20 rounded-3xl p-10 text-center hover:-translate-y-2 transition"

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

            Automation Solutions

          </h2>

          <p className="text-center text-gray-400 mt-8 max-w-3xl mx-auto">

            Intelligent automation solutions built to save time,
            improve efficiency and scale your business.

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

            {/* AUTOMATION PROCESS */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">
            Our Automation Process
          </h2>

          <p className="text-center text-gray-400 mt-8 max-w-3xl mx-auto">
            Every automation project follows a structured workflow to
            maximize efficiency and business growth.
          </p>

          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mt-20">

            {[
              "Business Analysis",
              "Workflow Planning",
              "AI Integration",
              "CRM Setup",
              "WhatsApp Automation",
              "Email Automation",
              "Testing & Optimization",
              "Live Deployment",
            ].map((step,index)=>(

              <motion.div
                key={step}
                whileHover={{y:-10}}
                className="bg-white/5 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8"
              >

                <div className="text-5xl font-black text-yellow-400">
                  0{index+1}
                </div>

                <h3 className="text-2xl font-bold mt-8">
                  {step}
                </h3>

                <p className="text-gray-400 mt-5 leading-8">
                  Designed to eliminate repetitive tasks while increasing
                  speed, accuracy and productivity.
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* AI AUTOMATION FEATURES */}

      <section className="py-24 bg-neutral-950">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">
            AI Automation Features
          </h2>

          <div className="grid lg:grid-cols-3 gap-8 mt-20">

            {[
              "Lead Qualification",
              "Chatbot Support",
              "Appointment Booking",
              "Invoice Automation",
              "Sales Pipeline",
              "WhatsApp Notifications",
              "Email Sequences",
              "Customer Follow-ups",
              "Analytics Dashboard",
            ].map((item)=>(

              <motion.div
                key={item}
                whileHover={{scale:1.03}}
                className="bg-white/5 backdrop-blur-xl border border-yellow-400/20 rounded-3xl p-8"
              >

                <Zap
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

      {/* PACKAGES */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">
            Automation Packages
          </h2>

          <div className="grid lg:grid-cols-3 gap-10 mt-20">

            {[
              {
                title:"Starter",
                price:"₹14,999",
                features:[
                  "1 Workflow",
                  "WhatsApp Integration",
                  "Email Automation",
                  "Basic CRM",
                  "30 Days Support",
                ],
              },
              {
                title:"Growth",
                price:"₹34,999",
                features:[
                  "5 AI Workflows",
                  "CRM Integration",
                  "Lead Automation",
                  "Analytics Dashboard",
                  "90 Days Support",
                ],
              },
              {
                title:"Enterprise",
                price:"Custom",
                features:[
                  "Unlimited Workflows",
                  "Custom AI Agents",
                  "API Integrations",
                  "Dedicated Manager",
                  "Priority Support",
                ],
              },
            ].map((plan)=>(

              <motion.div
                key={plan.title}
                whileHover={{scale:1.03,y:-10}}
                className="bg-white/5 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-10"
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

      {/* WHY AUTOMATION */}

      <section className="py-24 bg-neutral-950">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">
            Why Businesses Choose Automation
          </h2>

          <div className="grid lg:grid-cols-3 gap-8 mt-20">

            {[
              "Reduce Manual Work",
              "Save Business Time",
              "Improve Customer Experience",
              "Increase Team Productivity",
              "Higher Lead Conversion",
              "24/7 Automated Operations",
            ].map((item)=>(

              <motion.div
                key={item}
                whileHover={{y:-10}}
                className="bg-white/5 backdrop-blur-xl border border-yellow-400/20 rounded-3xl p-8"
              >

                <CheckCircle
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
            {/* WHY PRIMETECH */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-6xl font-black">
            Why PrimeTech Automation?
          </h2>

          <p className="text-center text-gray-400 mt-8 max-w-3xl mx-auto">
            We build reliable, scalable and secure automation systems that
            help businesses reduce costs, save time and increase revenue.
          </p>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-20">

            {[
              "AI Powered Workflows",
              "Secure Integrations",
              "Business Process Optimization",
              "24/7 Automated Operations",
              "Dedicated Support",
              "Scalable Architecture",
            ].map((item)=>(

              <motion.div
                key={item}
                whileHover={{y:-10}}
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
                q:"What businesses can use automation?",
                a:"Automation is useful for startups, restaurants, agencies, clinics, e-commerce stores and enterprises looking to streamline repetitive tasks.",
              },
              {
                q:"Can you integrate WhatsApp automation?",
                a:"Yes. We build automated WhatsApp flows for lead generation, customer support, appointment booking and follow-ups.",
              },
              {
                q:"Do you integrate CRM systems?",
                a:"Absolutely. We integrate CRMs to automate lead management, sales pipelines and customer communication.",
              },
              {
                q:"Can automation reduce manual work?",
                a:"Yes. Proper automation can reduce repetitive work by up to 80%, allowing your team to focus on business growth.",
              },
              {
                q:"Do you provide maintenance?",
                a:"Yes. We offer continuous monitoring, optimization and technical support after deployment.",
              },
            ].map((faq)=>(

              <motion.div
                key={faq.q}
                whileHover={{scale:1.01}}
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
            "linear-gradient(rgba(0,0,0,.82),rgba(0,0,0,.90)),url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=80')",
        }}
      >

        <div className="max-w-5xl mx-auto px-6 text-center">

          <Bot
            size={72}
            className="mx-auto text-yellow-400"
          />

          <h2 className="text-6xl md:text-7xl font-black mt-10 leading-tight">

            Ready To
            <br />

            <span className="text-yellow-400">
              Automate Your Business?
            </span>

          </h2>

          <p className="text-gray-300 text-xl mt-10 leading-9">

            Transform your business with AI automation, CRM integrations,
            WhatsApp workflows and intelligent systems that work 24/7 to
            improve productivity and drive growth.

          </p>

          <div className="flex justify-center gap-6 mt-14 flex-wrap">

            <Link
              href="/contact"
              className="bg-yellow-400 text-black px-10 py-5 rounded-xl font-bold hover:scale-105 transition"
            >
              Book Free Consultation
            </Link>

            <Link
              href="/portfolio"
              className="border border-yellow-400 px-10 py-5 rounded-xl hover:bg-yellow-400 hover:text-black transition"
            >
              View Our Work
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}