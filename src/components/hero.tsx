"use client";

import { useEffect, useState } from "react";
import AnimatedButton from "./ui/animated-button";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="pt-40 pb-20 lg:pt-56 lg:pb-32 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground mb-6 leading-tight">
            Build <span className="text-accent">remarkable</span> digital
            experiences
          </h1>

          <p className="text-lg text-foreground-secondary max-w-2xl mx-auto mb-8 leading-relaxed font-secondary">
            Fullstack developer crafting elegant solutions that combine
            beautiful design with powerful functionality. Let&apos;s create
            something extraordinary together.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <AnimatedButton variant="primary">View My Work</AnimatedButton>
            <AnimatedButton variant="secondary">Learn More</AnimatedButton>
          </div>

          <div className="relative w-full h-96 rounded-3xl overflow-hidden bg-muted border border-border">
            <img
              src="/development-workspace.png"
              alt="Development workspace"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
