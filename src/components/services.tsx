"use client";

import { Code, Wrench, Sparkles } from "lucide-react";
import AnimatedButton from "./ui/animated-button";

export default function Services() {
  const services = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "Site web & Application",
      description:
        "Du site vitrine au CRM sur mesure, je développe votre projet de A à Z. Interface moderne, backend robuste et déploiement sécurisé pour une solution prête à l'emploi.",
      features: [
        "Livraison en 4-8 semaines",
        "Design responsive sur tous écrans",
        "Performance optimale (score 90+)",
        "Formation à l'utilisation incluse"
      ],
      cta: "Démarrer un projet",
      featured: true
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Refonte & Optimisation",
      description:
        "Votre site est lent ou obsolète ? Je modernise votre application existante : design actuel, performances améliorées et nouvelles fonctionnalités pour booster vos conversions.",
      features: [
        "Audit complet offert",
        "Migration sans interruption",
        "SEO et vitesse améliorés",
        "Compatible dernières technologies"
      ],
      cta: "Audit gratuit",
      featured: false
    },
    {
      icon: <Wrench className="w-6 h-6" />,
      title: "Maintenance & Support",
      description:
        "Je prends en charge la maintenance technique de votre site : corrections de bugs, mises à jour de sécurité, ajout de fonctionnalités et support réactif pour garantir la continuité de votre activité.",
      features: [
        "Réponse sous 24h garantie",
        "Sauvegardes automatiques",
        "Mises à jour de sécurité",
        "Rapport mensuel d'activité"
      ],
      cta: "En savoir plus",
      featured: false
    },
  ];

  return (
    <section
      id="services"
      className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-background-secondary"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <div className="w-1 h-12 bg-accent mx-auto mb-6"></div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-6 leading-snug">
            Comment je peux <span className="text-accent">vous aider</span>
          </h2>
          <p className="text-lg text-foreground-secondary max-w-2xl mx-auto font-secondary">
            Trois façons de travailler ensemble pour donner vie à vos projets
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`bg-card rounded-2xl border p-8 transition-all duration-300 flex flex-col ${
                service.featured
                  ? "border-accent shadow-lg shadow-accent/10 lg:scale-105"
                  : "border-border hover:border-accent/50 hover:shadow-md"
              }`}
            >
              {service.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-white text-xs font-medium rounded-full">
                  Populaire
                </div>
              )}
              <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-accent/10 text-accent mb-6">
                {service.icon}
              </div>
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">
                {service.title}
              </h3>
              <p className="text-foreground-secondary leading-relaxed font-secondary mb-6">
                {service.description}
              </p>
              <ul className="space-y-3 mb-8 flex-grow">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-sm text-foreground-secondary font-secondary">
                    <span className="text-accent mr-2 mt-0.5 flex-shrink-0">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className="mt-auto">
                <AnimatedButton
                  variant={service.featured ? "primary" : "secondary"}
                  className="w-full"
                >
                  {service.cta}
                </AnimatedButton>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
