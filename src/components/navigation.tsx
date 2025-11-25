"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AnimatedButton from "./ui/animated-button";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur border-b border-border shadow-sm"
          : "bg-background"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link
          href="/"
          className="font-serif text-2xl font-semibold text-foreground transition-colors"
        >
          Yann Berlingeri
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link
            href="#about"
            className="relative text-foreground-secondary hover:text-foreground transition-colors text-sm font-secondary group"
          >
            À propos
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-300 ease-out"></span>
          </Link>
          <Link
            href="#services"
            className="relative text-foreground-secondary hover:text-foreground transition-colors text-sm font-secondary group"
          >
            Services
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-300 ease-out"></span>
          </Link>
          <Link
            href="#projects"
            className="relative text-foreground-secondary hover:text-foreground transition-colors text-sm font-secondary group"
          >
            Projets
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-300 ease-out"></span>
          </Link>
          <Link
            href="#testimonials"
            className="relative text-foreground-secondary hover:text-foreground transition-colors text-sm font-secondary group"
          >
            Temoignages
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-300 ease-out"></span>
          </Link>
        </div>
        <a href="#contact" >
          <AnimatedButton variant="primary">Me contacter</AnimatedButton>
        </a>
        
      </div>
    </nav>
  );
}
