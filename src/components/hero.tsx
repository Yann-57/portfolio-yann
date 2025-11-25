"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import AnimatedButton from "./ui/animated-button";
import { motion } from "framer-motion";

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const carouselImages = [
    {
      src: "/projet1.png",
      alt: "Projet 1",
    },
    {
      src: "/projet2.png",
      alt: "Projet 2",
    },
    {
      src: "/projet3.png",
      alt: "Projet 3",
    },
    {
      src: "/projet4.png",
      alt: "Projet 4",
    }
  ];

  if (!mounted) return null;

  return (
    <section className="relative pt-32 pb-12 lg:pt-48 lg:pb-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 bg-background">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-accent/5 rounded-full blur-3xl opacity-20" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-20">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-muted/50 text-foreground-secondary text-sm font-medium mb-8 border border-border/50 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Disponible pour de nouveaux projets
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-8 tracking-tight leading-[1.1]"
          >
            Créez des expériences web <br className="hidden sm:block" />
            <span className="text-foreground italic relative inline-block">
              inoubliables
              <svg className="absolute w-full h-3 -bottom-1 left-0 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="#c69171" strokeWidth="8" fill="none"  />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-foreground-secondary max-w-2xl mx-auto mb-10 leading-relaxed font-secondary"
          >
            Développeur Fullstack passionné. Je conçois des applications performantes 
            et esthétiques qui transforment vos visiteurs en clients fidèles.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a href="#projects">
              <AnimatedButton variant="primary">Découvrir mes projets</AnimatedButton>
            </a>
            <a href="#contact">
              <AnimatedButton variant="secondary">Me contacter</AnimatedButton>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Full Width Infinite Carousel */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="relative w-full overflow-hidden py-10 bg-background/50 backdrop-blur-sm border-y border-border/50"
      >
        <div className="flex gap-4 animate-scroll w-max hover:[animation-play-state:paused]">
          {[...carouselImages, ...carouselImages, ...carouselImages].map((img, index) => (
            <div
              key={index}
              className="relative h-[320px] w-[600px] flex-shrink-0 rounded-xl overflow-hidden border border-border/50"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="600px"
                priority={index < 4}
              />
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

