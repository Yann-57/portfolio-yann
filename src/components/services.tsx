"use client"

export default function Services() {
  const services = [
    {
      icon: "🎨",
      title: "UI/UX Design",
      description: "Beautiful, intuitive interfaces that users love to interact with",
    },
    {
      icon: "⚙️",
      title: "Backend Development",
      description: "Scalable server architecture and robust APIs",
    },
    {
      icon: "📱",
      title: "Responsive Design",
      description: "Seamless experiences across all devices and screen sizes",
    },
    {
      icon: "🔐",
      title: "Security & Performance",
      description: "Secure implementations with optimized performance",
    },
    {
      icon: "🚀",
      title: "Deployment & DevOps",
      description: "Smooth deployments and continuous integration setup",
    },
    {
      icon: "💡",
      title: "Consulting",
      description: "Technical guidance and architecture recommendations",
    },
  ]

  return (
    <section id="services" className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4 leading-snug">
            Services & <span className="text-accent">expertise</span>
          </h2>
          <p className="text-lg text-foreground-secondary max-w-2xl mx-auto font-secondary">
            Full spectrum of services to bring your vision to life
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card rounded-3xl border border-border shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 p-8"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{service.title}</h3>
              <p className="text-foreground-secondary leading-relaxed font-secondary">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
