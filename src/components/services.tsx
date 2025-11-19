"use client";

export default function Services() {
  const services = [
    {
      icon: "🎨",
      title: "Développement Frontend",
      description:
        "Interfaces modernes et performantes qui répondent à vos besoins",
      technologies: "React • Next.js • TypeScript • Tailwind",
    },
    {
      icon: "⚙️",
      title: "Développement Backend",
      description:
        "API robustes et scalables avec PHP et Node.js. Architecture sécurisée et optimisée pour la performance.",
      technologies: "PHP • Node.js • MySQL • PostgreSQL",
    },
    {
      icon: "🚀",
      title: "Applications Fullstack",
      description:
        "Solutions complètes de A à Z : conception, développement, tests et déploiement. Incluant authentification et gestion utilisateurs.",
      technologies: "Next.js • React • PHP • Base de données",
    },
    {
      icon: "🌍",
      title: "Sites Multilingues",
      description:
        "Implémentation de systèmes d'internationalisation complets. Support de multiples langues avec gestion de contenu localisé.",
      technologies: "next-intl • i18next • Traductions",
    },
    {
      icon: "⚡",
      title: "Optimisation & SEO",
      description:
        "Amélioration des performances et du référencement. Audit complet et optimisation technique de vos applications.",
      technologies: "Lighthouse • Analytics • Core Web Vitals",
    },
    {
      icon: "🔧",
      title: "Maintenance & Support",
      description:
        "Support technique continu, corrections de bugs et évolutions. Disponibilité garantie pour la pérennité de vos projets.",
      technologies: "Git • Monitoring • Documentation",
    },
  ];

  return (
    <section
      id="services"
      className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4 leading-snug">
            Services
          </h2>
          <p className="text-lg text-foreground-secondary max-w-2xl mx-auto font-secondary">
            Des solutions complètes pour vos projets web
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card rounded-3xl border border-border shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 p-8"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-foreground-secondary leading-relaxed font-secondary mb-3">
                {service.description}
              </p>
              <p className="text-sm text-accent font-secondary">
                {service.technologies}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
