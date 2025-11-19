"use client";

import AnimatedButton from "./ui/animated-button";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-background-secondary"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden">
              <img
                src="/yann.png"
                alt="Yann Berlingeri"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="w-1 h-12 bg-accent mb-6"></div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-6 leading-snug">
              À propos <span className="text-accent">de moi</span>
            </h2>
            <p className="text-base text-foreground-secondary mb-2 leading-relaxed font-secondary font-semibold">
              Développeur passionné basé au Laos
            </p>
            <p className="text-lg text-foreground-secondary mb-6 leading-relaxed font-secondary">
              Bonjour ! Je suis Yann, développeur fullstack basé à Vientiane.
              Passionné par le web, je crée des applications modernes qui
              allient design élégant et performance technique.
            </p>
            <p className="text-lg text-foreground-secondary mb-8 leading-relaxed font-secondary">
              Ma stack : PHP, JavaScript, Next.js et React. J'ai développé mon
              propre boilerplate avec auth, i18n et theming pour démarrer vos
              projets rapidement sans compromis sur la qualité.
            </p>
            <div className="mb-8">
              <ul className="space-y-2 text-foreground-secondary font-secondary">
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Architecture propre et maintenable</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Code optimisé pour la performance</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Design responsive multi-devices</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Intégration d&apos;API et services tiers</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Support multilingue (i18n)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Déploiement et CI/CD</span>
                </li>
              </ul>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <AnimatedButton variant="primary">
                Télécharger mon CV
              </AnimatedButton>
              <AnimatedButton variant="secondary">
                Voir mon GitHub
              </AnimatedButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
