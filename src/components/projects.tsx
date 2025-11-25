"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  SiNextdotjs,
  SiReact,
  SiPhp,
  SiMysql,
  SiTypescript,
  SiTailwindcss,
  SiPrisma,
  SiNodedotjs,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiStripe
} from "react-icons/si";
import { FaLock, FaSearch, FaChartBar } from "react-icons/fa";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  // Icônes pour les technologies
  const techIcons: { [key: string]: any } = {
    "Next.js": <SiNextdotjs className="w-4 h-4" />,
    "React": <SiReact className="w-4 h-4 text-[#61DAFB]" />,
    "PHP": <SiPhp className="w-4 h-4 text-[#777BB4]" />,
    "MySQL": <SiMysql className="w-4 h-4 text-[#4479A1]" />,
    "TypeScript": <SiTypescript className="w-4 h-4 text-[#3178C6]" />,
    "Tailwind CSS": <SiTailwindcss className="w-4 h-4 text-[#06B6D4]" />,
    "Shadcn/ui": <SiReact className="w-4 h-4 text-[#61DAFB]" />,
    "NextAuth.js": <FaLock className="w-4 h-4" />,
    "Prisma": <SiPrisma className="w-4 h-4 text-[#2D3748]" />,
    "Node.js": <SiNodedotjs className="w-4 h-4 text-[#339933]" />,
    "PostgreSQL": <SiPostgresql className="w-4 h-4 text-[#4169E1]" />,
    "Redis": <SiRedis className="w-4 h-4 text-[#DC382D]" />,
    "Docker": <SiDocker className="w-4 h-4 text-[#2496ED]" />,
    "Stripe": <SiStripe className="w-4 h-4 text-[#008CDD]" />,
    "SEO": <FaSearch className="w-4 h-4" />,
    "CRM": <FaChartBar className="w-4 h-4" />,
  };

  const projects = [
    {
      category: "CRM Immobilier",
      title: "Site pour agence immobilière avec CRM sur mesure",
      description:
        "Application complète pour agence immobilière avec gestion des biens, CRM intégré et interface client moderne.",
      longDescription:
        "Solution fullstack permettant la gestion complète d'une agence immobilière. CRM sur mesure pour suivre les clients et les biens, interface publique pour la recherche de propriétés et dashboard administrateur complet.",
      problem:
        "L'agence gérait ses biens et clients sur des fichiers Excel dispersés, entraînant des pertes d'informations, des doublons et une impossibilité de suivre efficacement les prospects. Aucune présence en ligne ne permettait aux clients de consulter les propriétés disponibles.",
      tags: [
        "Next.js",
        "React",
        "PHP",
        "MySQL",
        "CRM",
        "Tailwind CSS",
      ],
      features: [
        "CRM sur mesure pour gestion clients",
        "Catalogue de biens immobiliers",
        "Recherche avancée et filtres",
        "Dashboard admin complet",
        "Gestion des rendez-vous",
        "Formulaires de contact",
      ],
      image: "/projet3.png",
      featured: true,
    },
    {
      category: "Outil de développement",
      title: "Boilerplate personnalisé",
      description:
        "Base de code personnalisée pour démarrer rapidement des projets avec authentification, internationalisation et système de thèmes.",
      longDescription:
        "Développement d'un boilerplate complet incluant toutes les fonctionnalités essentielles pour une application moderne. Ce projet réduit le temps de setup initial et garantit les meilleures pratiques dès le départ.",
      problem:
        "Chaque nouveau projet nécessitait 2-3 semaines de configuration initiale (auth, i18n, theming, CI/CD). Cette répétition ralentissait le démarrage des projets et augmentait les risques d'incohérence entre les différentes applications.",
      tags: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Shadcn/ui",
        "NextAuth.js",
        "Prisma",
      ],
      features: [
        "Authentification complète",
        "Système de thèmes personnalisables",
        "Internationalisation (i18n)",
        "Composants UI réutilisables",
        "Architecture scalable",
        "Configuration CI/CD",
      ],
      image: "/projet2.png",
      featured: false,
    },
    {
      category: "Site vitrine",
      title: "Site pour avocat",
      description:
        "Site professionnel pour cabinet d'avocat avec présentation des services, optimisation SEO et formulaires de contact.",
      longDescription:
        "Site vitrine élégant pour cabinet d'avocat avec focus sur l'expérience utilisateur et le référencement. Présentation des domaines de compétences, formulaires de contact sécurisés et optimisation SEO complète.",
      problem:
        "Le cabinet d'avocat n'avait aucune présence digitale, limitant sa visibilité auprès de nouveaux clients. Les prospects devaient se déplacer ou appeler pour obtenir des informations de base sur les services proposés, créant une friction dans le parcours client.",
      tags: [
        "Next.js",
        "TypeScript",
        "SEO",
        "Tailwind CSS",
      ],
      features: [
        "Design professionnel et élégant",
        "Présentation des services",
        "Formulaires de contact sécurisés",
        "Optimisation SEO avancée",
        "Performance optimale",
        "Responsive design",
      ],
      image: "/projet1.png",
      featured: false,
    },
    // {
    //   category: "E-commerce",
    //   title: "Boutique en ligne",
    //   description:
    //     "Application e-commerce avec paiement intégré, gestion de stock et tableau de bord administrateur.",
    //   longDescription:
    //     "Solution e-commerce fullstack permettant la gestion complète d'une boutique en ligne. Interface moderne avec panier, filtres avancés et paiement sécurisé.",
    //   tags: [
    //     "Next.js",
    //     "React",
    //     "Stripe",
    //     "MySQL",
    //   ],
    //   features: [
    //     "Catalogue produits",
    //     "Panier et checkout",
    //     "Paiement en ligne",
    //     "Dashboard admin",
    //     "Gestion du stock",
    //     "Statistiques",
    //   ],
    //   image: "/projet4.png",
    //   featured: false,
    // },
  ];

  return (
    <section
      id="projects"
      className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-background-primary relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4 leading-snug"
          >
            Projets <span className="text-accent">sélectionnés</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-foreground-secondary font-secondary"
          >
            Découvrez quelques-uns de mes projets récents
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              layoutId={`project-${index}`}
              onClick={() => setSelectedProject(project)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`group rounded-3xl border border-border/50 bg-white shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer ${
                project.featured ? "lg:col-span-2" : ""
              }`}
            >
              <div className="relative overflow-hidden h-64 lg:h-80">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-end">
                   <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/10">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-6 lg:p-8">
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-3 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-foreground-secondary mb-6 font-secondary leading-relaxed">
                  {project.description}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs px-3 py-1 rounded-full bg-muted/50 border border-border text-foreground-secondary font-secondary inline-flex items-center gap-1.5"
                    >
                      {techIcons[tag] && <span className="text-sm">{techIcons[tag]}</span>}
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent
          showCloseButton={false}
          className="!max-w-[90vw] w-[90vw] h-[90vh] !max-h-[90vh] p-0 bg-white border border-border/50 sm:!max-w-[90vw] rounded-xl overflow-y-auto"
        >
          {selectedProject && (
            <>
              <div className="p-8 lg:p-12 max-w-5xl mx-auto">
                {/* En-tête */}
                <div className="space-y-3 mb-8">
                  <span className="inline-block text-xs font-medium text-accent font-secondary uppercase tracking-wider">
                    {selectedProject.category}
                  </span>
                  <DialogTitle className="font-serif text-3xl lg:text-4xl font-semibold text-foreground leading-tight">
                    {selectedProject.title}
                  </DialogTitle>
                  <DialogDescription className="text-lg text-foreground-secondary leading-relaxed font-secondary">
                    {selectedProject.longDescription}
                  </DialogDescription>
                </div>

                {/* Problématique résolue */}
                <div className="space-y-3 mb-8 p-6 rounded-xl bg-accent/5 border border-accent/20">
                  <h4 className="font-serif text-xl font-semibold text-foreground flex items-center gap-2">
                    <span className="text-accent">💡</span>
                    Problématique résolue
                  </h4>
                  <p className="text-foreground-secondary leading-relaxed font-secondary">
                    {selectedProject.problem}
                  </p>
                </div>

                {/* Fonctionnalités */}
                <div className="space-y-4 mb-8">
                  <h4 className="font-serif text-xl font-semibold text-foreground">Fonctionnalités clés</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                    {selectedProject.features.map((feature: string, index: number) => (
                      <li key={index} className="flex items-start gap-2 text-foreground-secondary font-secondary text-sm">
                        <span className="text-accent mt-1 flex-shrink-0">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="space-y-4 mb-8">
                  <h4 className="font-serif text-xl font-semibold text-foreground">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag: string, index: number) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 text-sm rounded-full bg-background border border-border text-foreground-secondary font-secondary inline-flex items-center gap-2"
                      >
                        {techIcons[tag] && <span className="text-base">{techIcons[tag]}</span>}
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Image en bas */}
                <div className="relative w-full h-[400px] rounded-xl overflow-hidden bg-muted mt-8">
                  <Image
                    src={selectedProject.image || "/placeholder.svg"}
                    alt={selectedProject.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Espacement final */}
                <div className="h-8"></div>
              </div>

              {/* Bouton fermer custom */}
              <button
                onClick={() => setSelectedProject(null)}
                className="fixed top-6 right-6 z-50 w-10 h-10 rounded-full bg-white flex items-center justify-center border-2 !border-accent hover:bg-accent hover:!border-accent hover:text-white transition-all duration-200 shadow-lg outline-none focus:outline-none focus:ring-0"
                aria-label="Fermer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
