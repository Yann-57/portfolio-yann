"use client"

export default function Stats() {
  const stats = [
    {
      number: "50+",
      label: "Projects Completed",
    },
    {
      number: "30+",
      label: "Happy Clients",
    },
    {
      number: "$2M+",
      label: "In Client Revenue",
    },
  ]

  return (
    <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-card rounded-3xl border border-border shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 p-8 text-center"
          >
            <div className="font-serif text-5xl lg:text-6xl font-semibold text-foreground mb-2">{stat.number}</div>
            <p className="text-foreground-secondary text-sm uppercase tracking-wider">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
