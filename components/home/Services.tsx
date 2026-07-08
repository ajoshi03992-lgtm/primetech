import Link from "next/link";

const services = [
  {
    title: "Website Development",
    description:
      "Modern, high-converting websites built to generate leads and grow your business.",
    link: "/services/website-development",
  },
  {
    title: "Restaurant Growth",
    description:
      "Swiggy, Zomato, Google Business, social media and complete restaurant growth systems.",
    link: "/services/restaurant-growth",
  },
  {
    title: "SEO Services",
    description:
      "Rank higher on Google and attract customers organically.",
    link: "/services/seo",
  },
  {
    title: "Social Media Marketing",
    description:
      "Build authority and generate leads through content and ads.",
    link: "/services/social-media",
  },
  {
    title: "Automation Systems",
    description:
      "Save time using WhatsApp automation, CRM systems and workflows.",
    link: "/services/automation",
  },
  {
    title: "Brand Identity",
    description:
      "Professional branding that makes your business stand out.",
    link: "/services/branding",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32">
      <div className="max-w-7xl mx-auto px-6">

        <p className="text-[#F5B800] uppercase tracking-[4px] text-center">
          Services
        </p>

        <h2 className="text-6xl font-black text-center mt-4">
          Growth Solutions
        </h2>

        <p className="text-center text-gray-400 max-w-3xl mx-auto mt-6">
          Everything your business needs to build authority,
          attract customers and increase revenue.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-20">

          {services.map((service) => (
            <div
              key={service.title}
              className="
              bg-black/50
              backdrop-blur-md
              border
              border-[#F5B800]/20
              rounded-3xl
              p-8
              hover:border-[#F5B800]
              hover:-translate-y-2
              transition-all
              duration-300
              "
            >
              <h3 className="text-3xl font-bold">
                {service.title}
              </h3>

              <p className="text-gray-400 mt-5 leading-7">
                {service.description}
              </p>

              <Link
                href={service.link}
                className="
                inline-block
                mt-8
                text-[#F5B800]
                font-semibold
                "
              >
                Learn More →
              </Link>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}