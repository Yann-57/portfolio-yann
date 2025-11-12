"use client"

import AnimatedButton from "./ui/animated-button";

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-background-secondary">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative h-96 rounded-3xl overflow-hidden">
              <img src="/professional-developer-portrait.png" alt="Developer" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="w-1 h-12 bg-accent mb-6"></div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-6 leading-snug">
              Crafting <span className="text-accent">digital solutions</span> with care
            </h2>
            <p className="text-lg text-foreground-secondary mb-6 leading-relaxed font-secondary">
              With over 8 years of experience in fullstack development, I&apos;ve worked with startups and enterprises
              to build scalable, beautiful applications that users love.
            </p>
            <p className="text-lg text-foreground-secondary mb-8 leading-relaxed font-secondary">
              I specialize in React, Node.js, and modern web technologies, with a passion for creating intuitive user
              experiences backed by robust architecture.
            </p>
            <AnimatedButton variant="primary">Download CV</AnimatedButton>
          </div>
        </div>
      </div>
    </section>
  )
}
