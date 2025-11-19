"use client";

export default function Stats() {
  const stats = [
    {
      number: "4+",
      label: "Années d'expérience",
      description: "En développement web fullstack PHP & JavaScript",
    },
    {
      number: "12+",
      label: "Technologies maîtrisées",
      description: "Frontend, Backend & DevOps",
    },
    {
      number: "24h",
      label: "Temps de réponse sous 24h",
      description: "Communication réactive garantie",
    },
  ];

  return (
    <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-card rounded-3xl border border-border shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 p-8 text-center"
          >
            <div className="font-serif text-5xl lg:text-6xl font-semibold text-foreground mb-2">
              {stat.number}
            </div>
            <p className="text-foreground text-base font-semibold mb-1">
              {stat.label}
            </p>
            <p className="text-foreground-secondary text-sm">
              {stat.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
