"use client"

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Founder, TechStart",
      quote: "Exceptional developer who truly understands user needs. Delivered beyond expectations.",
      avatar: "/professional-woman-portrait.png",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "CTO, Growth Inc",
      quote: "Brilliant technical mind paired with excellent communication. Highly recommended.",
      avatar: "/professional-man-avatar.png",
      rating: 5,
    },
    {
      name: "Emma Davis",
      role: "Product Manager, Digital Co",
      quote: "Transformed our vision into a beautiful reality. Absolute pleasure to work with.",
      avatar: "/professional-woman-avatar.png",
      rating: 5,
    },
  ]

  return (
    <section id="testimonials" className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4 leading-snug">
            Trusted by <span className="text-accent">amazing teams</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-3xl border border-border shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 p-8"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-accent">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-foreground-secondary mb-6 italic leading-relaxed font-secondary">"{testimonial.quote}"</p>
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-serif font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-foreground-secondary font-secondary">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
