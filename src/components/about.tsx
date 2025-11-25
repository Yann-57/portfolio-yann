"use client";

import Image from "next/image";
import AnimatedButton from "./ui/animated-button";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-background-secondary"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative rounded-3xl overflow-hidden aspect-square w-full max-w-xs md:max-w-sm lg:max-w-none">
              <Image
                src="/yann.png"
                alt="Yann Berlingeri"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 300px, (max-width: 1024px) 400px, 40vw"
                priority
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="w-1 h-12 bg-accent mb-6"></div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-6 leading-snug">
              À propos <span className="text-accent">de moi</span>
            </h2>
            <p className="text-base text-foreground-secondary mb-2 leading-relaxed font-secondary font-semibold">
              Développeur fullstack depuis 4+ ans
            </p>
            <p className="text-lg text-foreground-secondary mb-6 leading-relaxed font-secondary">
              Bonjour ! Je suis Yann, développeur fullstack spécialisé dans la création
              d'applications web modernes. Je transforme vos idées en produits digitaux
              performants qui captivent vos utilisateurs et font grandir votre business.
            </p>
            <p className="text-lg text-foreground-secondary mb-8 leading-relaxed font-secondary">
              J'ai développé mon propre boilerplate Next.js/React avec authentification complète,
              internationalisation et theming avancé. Résultat : vos projets démarrent en quelques
              jours au lieu de semaines, sans compromis sur la qualité du code.
            </p>
            <div className="mb-8">
              <ul className="space-y-3 text-foreground-secondary font-secondary">
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl">✓</span>
                  <span><strong className="text-foreground">Stack moderne :</strong> Next.js, React, PHP, TypeScript, Tailwind CSS</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl">✓</span>
                  <span><strong className="text-foreground">Livraison rapide :</strong> Boilerplate prêt à l'emploi pour démarrer vos projets en production</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl">✓</span>
                  <span><strong className="text-foreground">Expertise DevOps :</strong> Docker, CI/CD, déploiement automatisé</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl">✓</span>
                  <span><strong className="text-foreground">Avantage Remote (Laos 🇱🇦) :</strong> Je travaille pendant que vous dormez. Vos demandes du soir sont traitées pour le lendemain matin.</span>
                </li>
              </ul>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#projects">
                <AnimatedButton variant="primary">
                  Découvrir mes projets
                </AnimatedButton>
              </a>
              <a href="https://github.com/Yann-57" target="_blank" rel="noopener noreferrer">
                <AnimatedButton variant="secondary">
                  Voir mon GitHub
                </AnimatedButton>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
