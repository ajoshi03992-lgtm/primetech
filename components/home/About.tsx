"use client";

import { motion } from "framer-motion";
import {
    TrendingUp,
    Globe,
    Bot,
    BadgeCheck
} from "lucide-react";

const features = [
    {
        icon: TrendingUp,
        title: "Revenue Focused",
        desc: "Every strategy we create is designed to increase revenue and business growth."
    },
    {
        icon: Globe,
        title: "Digital Presence",
        desc: "Professional websites and branding that build trust instantly."
    },
    {
        icon: Bot,
        title: "Automation",
        desc: "Save hundreds of hours through smart business automation."
    },
    {
        icon: BadgeCheck,
        title: "Long-Term Partner",
        desc: "We don't disappear after delivery. We grow with your business."
    }
];

export default function About() {

    return (

        <section className="py-32">

            <div className="max-w-7xl mx-auto px-6">

                <motion.div

                    initial={{opacity:0,y:50}}
                    whileInView={{opacity:1,y:0}}
                    transition={{duration:.8}}

                >

                    <p className="text-yellow-500 uppercase tracking-[6px]">

                        ABOUT PRIMETECH

                    </p>

                    <h2 className="text-6xl font-black mt-5 leading-tight">

                        More Than A Web Agency.

                        <br/>

                        Your Growth Partner.

                    </h2>

                    <p className="text-gray-400 mt-10 text-xl max-w-4xl leading-9">

                        PrimeTech helps businesses grow through
                        websites, branding, restaurant growth,
                        automation, SEO and lead generation.

                        We don't sell websites.

                        We build complete growth systems.

                    </p>

                </motion.div>

                <div className="grid lg:grid-cols-2 gap-20 mt-24">

                    <motion.div

                        initial={{opacity:0,x:-50}}
                        whileInView={{opacity:1,x:0}}

                    >

                        <div className="grid grid-cols-2 gap-8">

                            <div className="glass p-10 rounded-3xl">

                                <h1 className="text-6xl font-black gold">

                                    50+

                                </h1>

                                <p className="text-gray-400 mt-3">

                                    Projects Completed

                                </p>

                            </div>

                            <div className="glass p-10 rounded-3xl">

                                <h1 className="text-6xl font-black gold">

                                    20+

                                </h1>

                                <p className="text-gray-400 mt-3">

                                    Happy Clients

                                </p>

                            </div>

                            <div className="glass p-10 rounded-3xl">

                                <h1 className="text-6xl font-black gold">

                                    5+

                                </h1>

                                <p className="text-gray-400 mt-3">

                                    Growth Services

                                </p>

                            </div>

                            <div className="glass p-10 rounded-3xl">

                                <h1 className="text-6xl font-black gold">

                                    24/7

                                </h1>

                                <p className="text-gray-400 mt-3">

                                    Support

                                </p>

                            </div>

                        </div>

                    </motion.div>

                    <motion.div

                        initial={{opacity:0,x:50}}
                        whileInView={{opacity:1,x:0}}

                    >

                        <div className="space-y-8">

                            {features.map((item)=>{

                                const Icon=item.icon;

                                return(

                                    <div
                                    key={item.title}
                                    className="glass rounded-3xl p-8">

                                        <div className="flex gap-6">

                                            <Icon
                                            size={42}
                                            className="text-yellow-500"/>

                                            <div>

                                                <h3 className="text-3xl font-bold">

                                                    {item.title}

                                                </h3>

                                                <p className="text-gray-400 mt-3">

                                                    {item.desc}

                                                </p>

                                            </div>

                                        </div>

                                    </div>

                                )

                            })}

                        </div>

                    </motion.div>

                </div>

            </div>

        </section>

    )

}