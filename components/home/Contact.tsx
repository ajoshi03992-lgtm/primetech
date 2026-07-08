"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Send,
} from "lucide-react";

export default function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Website Development",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message = `🚀 New PrimeTech Enquiry

👤 Name: ${formData.name}

📧 Email: ${formData.email}

📞 Phone: ${formData.phone}

💼 Service: ${formData.service}

📝 Project Details:

${formData.message}`;

    window.open(
      `https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <section id="contact" className="py-32">

      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
        >

          <p className="text-yellow-500 uppercase tracking-[6px] text-center">
            Contact
          </p>

          <h2 className="text-6xl font-black text-center mt-5">
            Let's Grow Your Business
          </h2>

          <p className="text-gray-400 text-center max-w-3xl mx-auto mt-6">
            Fill out the form below and our team will contact you
            within 24 hours.
          </p>

        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 mt-20">

          <div className="lg:col-span-2 space-y-8">

            <div className="glass rounded-3xl p-8">

              <Phone
                className="text-yellow-500 mb-5"
                size={34}
              />

              <h3 className="text-2xl font-bold">
                Call Us
              </h3>

              <p className="text-gray-400 mt-4">
                +91 9209348807
              </p>

            </div>

            <div className="glass rounded-3xl p-8">

              <Mail
                className="text-yellow-500 mb-5"
                size={34}
              />

              <h3 className="text-2xl font-bold">
                Email
              </h3>

              <p className="text-gray-400 mt-4">
                primetech0822@gmail.com
              </p>

            </div>

            <div className="glass rounded-3xl p-8">

              <MapPin
                className="text-yellow-500 mb-5"
                size={34}
              />

              <h3 className="text-2xl font-bold">
                Location
              </h3>

              <p className="text-gray-400 mt-4">
                Pune, Maharashtra
              </p>

            </div>

          </div>

          <div className="lg:col-span-3">

            <form
              onSubmit={handleSubmit}
              className="glass rounded-3xl p-10 space-y-6"
            >
                            <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full bg-transparent border border-yellow-500/20 rounded-xl px-6 py-4 outline-none"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="w-full bg-transparent border border-yellow-500/20 rounded-xl px-6 py-4 outline-none"
              />

              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full bg-transparent border border-yellow-500/20 rounded-xl px-6 py-4 outline-none"
              />

              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full bg-black border border-yellow-500/20 rounded-xl px-6 py-4 outline-none"
              >
                <option>Website Development</option>
                <option>Restaurant Growth</option>
                <option>SEO</option>
                <option>Branding</option>
                <option>Automation</option>
                <option>Marketing</option>
              </select>

              <textarea
                rows={6}
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your project..."
                className="w-full bg-transparent border border-yellow-500/20 rounded-xl px-6 py-4 outline-none"
              />
                            <button
                type="submit"
                className="
                w-full
                bg-yellow-500
                text-black
                py-5
                rounded-xl
                font-bold
                flex
                items-center
                justify-center
                gap-3
                hover:scale-[1.02]
                duration-300
                "
              >
                Send Inquiry
                <Send size={20} />
              </button>

            </form>

          </div>

        </div>

      </div>
          </section>
  );
}