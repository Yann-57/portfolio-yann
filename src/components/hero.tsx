"use client";

import { useEffect, useState } from "react";
import AnimatedButton from "./ui/animated-button";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="pt-40 pb-20 lg:pt-56 lg:pb-32 bg-background">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground mb-6 leading-tight">
            <span className="text-accent">Créez</span> des applications web qui{" "}
            <span className="text-accent"> performent</span>
          </h1>

          <p className="text-lg text-foreground-secondary max-w-2xl mx-auto mb-8 leading-relaxed font-secondary">
            Développeur fullstack PHP & JavaScript. Je transforme vos idées en
            solutions digitales robustes et élégantes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <AnimatedButton variant="primary">Voir mes projets</AnimatedButton>
            <AnimatedButton variant="secondary">Me contacter</AnimatedButton>
          </div>
        </div>
      </div>

      <div className="w-full">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="relative w-full h-96 overflow-hidden">
            <div className="carousel-container w-full h-full">
              <div className="carousel-track flex gap-6 animate-scroll">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80"
                  alt="Analytics Dashboard"
                  className="h-96 object-contain flex-shrink-0"
                />
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80"
                  alt="Data Visualization"
                  className="h-96 object-contain flex-shrink-0"
                />
                <img
                  src="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80"
                  alt="E-Commerce Dashboard"
                  className="h-96 object-contain flex-shrink-0"
                />
                <img
                  src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&q=80"
                  alt="Mobile Shopping App"
                  className="h-96 object-contain flex-shrink-0"
                />
                <img
                  src="https://images.unsplash.com/photo-1555421689-d68471e189f2?w=1200&q=80"
                  alt="Modern Workspace"
                  className="h-96 object-contain flex-shrink-0"
                />
                <img
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=80"
                  alt="Team Collaboration"
                  className="h-96 object-contain flex-shrink-0"
                />
                {/* Duplicate images for seamless loop */}
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80"
                  alt="Analytics Dashboard"
                  className="h-96 object-contain flex-shrink-0"
                />
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80"
                  alt="Data Visualization"
                  className="h-96 object-contain flex-shrink-0"
                />
                <img
                  src="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80"
                  alt="E-Commerce Dashboard"
                  className="h-96 object-contain flex-shrink-0"
                />
                <img
                  src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&q=80"
                  alt="Mobile Shopping App"
                  className="h-96 object-contain flex-shrink-0"
                />
                <img
                  src="https://images.unsplash.com/photo-1555421689-d68471e189f2?w=1200&q=80"
                  alt="Modern Workspace"
                  className="h-96 object-contain flex-shrink-0"
                />
                <img
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=80"
                  alt="Team Collaboration"
                  className="h-96 object-contain flex-shrink-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
