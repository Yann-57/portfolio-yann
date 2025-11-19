"use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background-secondary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-lg font-semibold text-foreground mb-4">Navigation</h3>
            <div className="flex flex-col gap-2">
              <Link
                href="/"
                className="text-foreground-secondary hover:text-foreground transition-colors text-sm font-secondary"
              >
                Accueil
              </Link>
              <Link
                href="#about"
                className="text-foreground-secondary hover:text-foreground transition-colors text-sm font-secondary"
              >
                À propos
              </Link>
              <Link
                href="#services"
                className="text-foreground-secondary hover:text-foreground transition-colors text-sm font-secondary"
              >
                Services
              </Link>
              <Link
                href="#projects"
                className="text-foreground-secondary hover:text-foreground transition-colors text-sm font-secondary"
              >
                Projets
              </Link>
              <Link
                href="#contact"
                className="text-foreground-secondary hover:text-foreground transition-colors text-sm font-secondary"
              >
                Contact
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-foreground mb-4">Services</h3>
            <div className="flex flex-col gap-2">
              <Link
                href="#services"
                className="text-foreground-secondary hover:text-foreground transition-colors text-sm font-secondary"
              >
                Développement Frontend
              </Link>
              <Link
                href="#services"
                className="text-foreground-secondary hover:text-foreground transition-colors text-sm font-secondary"
              >
                Développement Backend
              </Link>
              <Link
                href="#services"
                className="text-foreground-secondary hover:text-foreground transition-colors text-sm font-secondary"
              >
                Applications Fullstack
              </Link>
              <Link
                href="#services"
                className="text-foreground-secondary hover:text-foreground transition-colors text-sm font-secondary"
              >
                Optimisation SEO
              </Link>
              <Link
                href="#services"
                className="text-foreground-secondary hover:text-foreground transition-colors text-sm font-secondary"
              >
                Maintenance
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-foreground mb-4">Informations</h3>
            <div className="flex flex-col gap-2">
              <Link
                href="#"
                className="text-foreground-secondary hover:text-foreground transition-colors text-sm font-secondary"
              >
                Mentions légales
              </Link>
              <Link
                href="#"
                className="text-foreground-secondary hover:text-foreground transition-colors text-sm font-secondary"
              >
                Politique de confidentialité
              </Link>
              <Link
                href="#"
                className="text-foreground-secondary hover:text-foreground transition-colors text-sm font-secondary"
              >
                Conditions générales
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-foreground mb-4">Contact</h3>
            <div className="flex flex-col gap-2 mb-4">
              <p className="text-foreground-secondary text-sm font-secondary">contact@yannberlingeri.com</p>
              <p className="text-foreground-secondary text-sm font-secondary">Vientiane, Laos</p>
            </div>
            <div className="flex gap-4">
              <Link
                href="https://github.com/yannberlingeri"
                className="text-foreground-secondary hover:text-accent transition-colors font-secondary text-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </Link>
              <Link
                href="https://linkedin.com/in/yannberlingeri"
                className="text-foreground-secondary hover:text-accent transition-colors font-secondary text-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </Link>
              <Link
                href="https://twitter.com/yannberlingeri"
                className="text-foreground-secondary hover:text-accent transition-colors font-secondary text-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                Twitter
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-sm text-foreground-secondary font-secondary">
          <p className="mb-2">&copy; 2025 Yann Berlingeri - Développeur Fullstack | Tous droits réservés</p>
          <p className="text-xs">Fait avec ❤️ et ☕ à Vientiane</p>
        </div>
      </div>
    </footer>
  );
}
