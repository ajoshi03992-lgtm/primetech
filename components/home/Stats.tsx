export default function Stats() {
  const stats = [
    { number: "50+", title: "Projects" },
    { number: "20+", title: "Clients" },
    { number: "95%", title: "Retention" },
    { number: "24/7", title: "Support" },
  ];

  return (
    <section className="py-24 section-bg">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-8">

          {stats.map((item) => (
            <div
              key={item.title}
              className="bg-black/70 border border-yellow-500/20 rounded-xl p-10 text-center"
            >
              <h2 className="text-5xl font-bold text-yellow-500">
                {item.number}
              </h2>

              <p className="text-gray-300 mt-3">
                {item.title}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}