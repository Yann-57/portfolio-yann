"use client"

export default function Projects() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-featured online store with real-time inventory management",
      tags: ["React", "Node.js", "PostgreSQL"],
      image: "/ecommerce-dashboard-interface.png",
      featured: true,
    },
    {
      title: "Analytics Dashboard",
      description: "Real-time data visualization platform",
      tags: ["Next.js", "TypeScript", "D3.js"],
      image: "/analytics-charts-data.jpg",
    },
    {
      title: "Social Network",
      description: "Community platform with real-time messaging",
      tags: ["React", "WebSocket", "MongoDB"],
      image: "/social-media-interface.png",
    },
    {
      title: "Mobile App",
      description: "Cross-platform fitness tracking application",
      tags: ["React Native", "Firebase"],
      image: "/mobile-fitness-app.jpg",
    },
  ]

  return (
    <section id="projects" className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-background-secondary">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4 leading-snug">
            Featured <span className="text-accent">projects</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`bg-card rounded-3xl border border-border shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 overflow-hidden group cursor-pointer ${project.featured ? "lg:col-span-2" : ""}`}
            >
              <div className="relative overflow-hidden h-64 lg:h-80">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 lg:p-8">
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-2">{project.title}</h3>
                <p className="text-foreground-secondary mb-4 font-secondary">{project.description}</p>
                <div className="flex gap-2 flex-wrap">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="text-xs px-3 py-1 rounded-full bg-muted text-foreground-secondary font-secondary">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
