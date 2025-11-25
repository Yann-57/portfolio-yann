"use client";

import type React from "react";

import { useState } from "react";
import AnimatedButton from "./ui/animated-button";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    budget: "",
    message: "",
    consent: false,
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Une erreur est survenue");
      }

      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        company: "",
        budget: "",
        message: "",
        consent: false,
      });
      // Reset status after 5 seconds
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4 leading-snug">
            Démarrons votre <span className="text-accent">projet</span>
          </h2>
          <p className="text-lg text-foreground-secondary mb-6 font-secondary">
            Discutons de votre projet et voyons comment je peux vous aider
          </p>
          <p className="text-base text-foreground-secondary font-secondary mb-4">
            Que vous ayez un projet précis ou simplement une idée à explorer, je
            serais ravi d&apos;en discuter avec vous. Remplissez le formulaire
            ci-dessous ou contactez-moi directement par email.
          </p>
          <div className="inline-block bg-card rounded-xl border border-border p-4 mb-8">
            <div className="flex items-center gap-2 text-sm text-foreground-secondary font-secondary mb-1">
              <span className="text-green-500">🟢</span>
              <span className="font-semibold">
                Disponible pour nouveaux projets
              </span>
            </div>
            <p className="text-xs text-foreground-secondary font-secondary">
              Temps de réponse : &lt; 24h
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            name="name"
            placeholder="Jean Dupont"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background-secondary text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors duration-200"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="jean@exemple.com"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background-secondary text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors duration-200"
            required
          />
          <input
            type="text"
            name="company"
            placeholder="Nom de votre entreprise (optionnel)"
            value={formData.company}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background-secondarytext-foreground placeholder-muted-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors duration-200"
          />
          <select
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background-secondary text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors duration-200"
            required
          >
            <option value="">Sélectionnez votre budget</option>
            <option value="moins-2000">Moins de 2 000€</option>
            <option value="2000-5000">2 000€ - 5 000€</option>
            <option value="5000-10000">5 000€ - 10 000€</option>
            <option value="plus-10000">Plus de 10 000€</option>
          </select>
          <textarea
            name="message"
            placeholder="Décrivez brièvement votre projet, vos objectifs et vos délais"
            rows={6}
            value={formData.message}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background-secondary text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors duration-200 resize-none"
            required
          />
          <div className="flex items-start gap-2">
            <input
              type="checkbox"
              name="consent"
              id="consent"
              checked={formData.consent}
              onChange={handleCheckboxChange}
              className="mt-1 rounded border-border text-accent focus:ring-accent"
              required
            />
            <label
              htmlFor="consent"
              className="text-sm text-foreground-secondary font-secondary"
            >
              J&apos;accepte d&apos;être recontacté par email
            </label>
          </div>
          <AnimatedButton variant="primary" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Envoi en cours..." : "Envoyer le message"}
          </AnimatedButton>
          {submitStatus === "success" && (
            <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-600 text-center">
              Message envoyé avec succès ! Je vous répondrai sous 24h.
            </div>
          )}
          {submitStatus === "error" && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 text-center">
              Une erreur est survenue. Veuillez réessayer ou m'envoyer un email directement.
            </div>
          )}
        </form>

        <div className="mt-12 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-sm font-secondary">
              <p className="text-accent mb-1">💬 Aucun engagement</p>
              <p className="text-foreground-secondary">
                Le premier échange est gratuit
              </p>
            </div>
            <div className="text-sm font-secondary">
              <p className="text-accent mb-1">🔒 Confidentialité</p>
              <p className="text-foreground-secondary">
                Vos informations restent privées
              </p>
            </div>
            <div className="text-sm font-secondary">
              <p className="text-accent mb-1">⚡ Réponse rapide</p>
              <p className="text-foreground-secondary">
                Réponse sous 24h maximum
              </p>
            </div>
          </div>
          <div className="text-sm text-foreground-secondary font-secondary">
            <p className="mb-2">
              <strong>Email:</strong> contact@yannberlingeri.com
            </p>
            <p className="mb-2">
              <strong>Localisation:</strong> Vientiane, Laos 🇱🇦
            </p>
            <p>
              <strong>Disponibilité:</strong> Lun-Ven, 9h-18h (GMT+7)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
