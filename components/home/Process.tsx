export default function Process() {
  const steps = [
    "Discovery",
    "Strategy",
    "Execution",
    "Growth",
  ];

  return (
    <section className="py-32">

      <div className="max-w-7xl mx-auto px-6">

        <p className="text-yellow-500 uppercase tracking-[4px] text-center">
          Process
        </p>

        <h2 className="text-6xl font-black text-center text-white mt-5">
          How We Work
        </h2>

        <div className="grid md:grid-cols-4 gap-8 mt-20">

          {steps.map((step, index) => (
            <div
              key={step}
              className="bg-black/50 border border-yellow-500/20 p-10 text-center"
            >
              <div className="text-6xl font-black text-yellow-500">
                0{index + 1}
              </div>

              <h3 className="text-2xl font-bold text-white mt-5">
                {step}
              </h3>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}