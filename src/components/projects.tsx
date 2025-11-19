"use client";

export default function Projects() {
  const projects = [
    {
      category: "Outil de développement",
      title: "Boilerplate Next.js Pro",
      description:
        "Base de code professionnelle pour démarrer rapidement des projets Next.js avec authentification, internationalisation et système de thèmes.",
      longDescription:
        "Développement d'un boilerplate complet Next.js incluant toutes les fonctionnalités essentielles pour une application moderne. Ce projet réduit de 70% le temps de setup initial et garantit les meilleures pratiques dès le départ.",
      tags: [
        "Next.js 14",
        "TypeScript",
        "Tailwind CSS",
        "Shadcn/ui",
        "NextAuth.js",
        "Prisma",
      ],
      features: [
        "Authentification complète (NextAuth.js)",
        "Système de thèmes personnalisables (light/dark)",
        "Internationalisation (i18n) avec next-intl",
        "Composants UI réutilisables (Shadcn)",
        "Architecture scalable et TypeScript strict",
        "Configuration CI/CD incluse",
      ],
      image: "/placeholder.svg",
      featured: true,
    },
    {
      category: "E-commerce",
      title: "E-commerce avec Dashboard",
      description:
        "Application complète de boutique en ligne avec paiement intégré, gestion de stock temps réel et tableau de bord administrateur.",
      longDescription:
        "Solution e-commerce fullstack permettant la gestion complète d'une boutique. Interface moderne avec panier, filtres avancés et paiement sécurisé. Dashboard complet avec statistiques temps réel et gestion des produits.",
      tags: [
        "Next.js",
        "React",
        "PHP/Node.js",
        "MySQL",
        "Stripe",
        "Tailwind CSS",
      ],
      features: [
        "Catalogue avec recherche et filtres",
        "Panier et checkout sécurisé",
        "Paiement en ligne (Stripe/PayPal)",
        "Dashboard admin complet",
        "Gestion automatisée du stock",
        "Statistiques et analytics",
      ],
      metrics: [
        "Score Lighthouse: 95/100",
        "Temps de chargement < 2s",
        "+40% de conversions",
      ],
      image: "/placeholder.svg",
    },
    {
      category: "SaaS",
      title: "Plateforme de Gestion de Projets",
      description:
        "Application collaborative multilingue avec système de rôles avancé et collaboration temps réel.",
      longDescription:
        "Plateforme SaaS complète pour la gestion de projets. Système de workspaces multi-équipes, attribution de tâches, suivi du temps et notifications temps réel. Interface disponible en 5 langues.",
      tags: [
        "Next.js",
        "TypeScript",
        "Node.js",
        "PostgreSQL",
        "Redis",
        "WebSocket",
        "Docker",
      ],
      features: [
        "Gestion projets et tâches",
        "Collaboration temps réel (WebSocket)",
        "Système de permissions granulaire",
        "Support de 5 langues",
        "Notifications push",
        "API publique documentée",
      ],
      metrics: [
        "99.9% uptime",
        "Support 10k+ utilisateurs simultanés",
        "CDN global pour latence minimale",
      ],
      image: "/placeholder.svg",
    },
    {
      category: "Site vitrine",
      title: "Site Corporate Multilingue",
      description:
        "Site professionnel avec CMS headless, optimisation SEO avancée et performances exceptionnelles.",
      longDescription:
        "Refonte complète d'un site corporate avec focus sur SEO et performance. CMS headless pour gestion simplifiée, optimisation images/vidéos et formulaires intelligents. Site multilingue avec contenu adapté par marché.",
      tags: ["Next.js (SSG)", "Headless CMS", "next-intl", "Vercel"],
      features: [
        "CMS headless (Sanity/Strapi)",
        "SEO optimisé pour 3 langues",
        "Formulaires de contact avancés",
        "Galerie photos optimisée",
        "Blog intégré",
        "Analytics détaillés",
      ],
      metrics: [
        "Score PageSpeed: 98/100",
        "Position #1 sur mots-clés ciblés",
        "+150% de trafic organique en 6 mois",
        "Temps de chargement: 1.2s",
      ],
      image: "/placeholder.svg",
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-background-secondary"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4 leading-snug">
            Projets <span className="text-accent">sélectionnés</span>
          </h2>
          <p className="text-lg text-foreground-secondary font-secondary">
            Découvrez mes réalisations récentes
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`bg-card rounded-3xl border border-border shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 overflow-hidden group cursor-pointer ${
                project.featured ? "lg:col-span-2" : ""
              }`}
            >
              <div className="relative overflow-hidden h-64 lg:h-80">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 lg:p-8">
                <p className="text-sm text-accent mb-2 font-secondary">
                  {project.category}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="text-foreground-secondary mb-4 font-secondary">
                  {project.description}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs px-3 py-1 rounded-full bg-muted text-foreground-secondary font-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
