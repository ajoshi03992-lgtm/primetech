export default function Industries() {
  const industries = [
    "Restaurants",
    "Real Estate",
    "Healthcare",
    "Education",
    "Construction",
    "Local Businesses",
  ];

  return (
    <section
      id="industries"
      className="py-28 relative"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,.85),rgba(0,0,0,.85)),url('/office-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="max-w-7xl mx-auto px-6">

        <p className="text-[#F5B800] uppercase tracking-[4px] text-center mb-4">
          Industries We Serve
        </p>

        <h2 className="text-6xl font-bold text-center text-white">
          Businesses We Help Scale
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-20">

          {industries.map((industry) => (
            <div
              key={industry}
              className="bg-black/50 backdrop-blur-sm border border-[#F5B800]/20 rounded-2xl p-10 hover:border-[#F5B800] transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-white">
                {industry}
              </h3>

              <p className="text-gray-400 mt-4">
                Complete growth systems, lead generation,
                branding and automation.
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}