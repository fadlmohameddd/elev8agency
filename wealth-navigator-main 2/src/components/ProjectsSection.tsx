const projects = [
  {
    title: "SaaS Dashboard",
    category: "Web App",
    gradient: "from-blue-600/30 via-cyan-500/20 to-transparent",
  },
  {
    title: "Fitness Mobile App",
    category: "Mobile App",
    gradient: "from-emerald-600/30 via-teal-500/20 to-transparent",
  },
  {
    title: "Brand Marketing Site",
    category: "Website",
    gradient: "from-violet-600/30 via-purple-500/20 to-transparent",
  },
  {
    title: "Growth Campaign",
    category: "Media Buying",
    gradient: "from-orange-600/30 via-amber-500/20 to-transparent",
  },
];

const ProjectsSection = () => {
  return (
    <section id="work" className="relative z-10 w-full px-4 md:px-12 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <p className="text-muted-foreground text-sm font-medium tracking-widest uppercase mb-4">Portfolio</p>
          <h2 className="text-foreground font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight">
            Featured Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={i}
              className="glass-card rounded-2xl overflow-hidden group cursor-pointer hover:border-foreground/20 transition-all duration-300"
            >
              {/* Abstract mockup area */}
              <div className={`h-64 bg-gradient-to-br ${project.gradient} relative`}>
                {/* Abstract UI elements */}
                <div className="absolute inset-6 border border-foreground/10 rounded-xl">
                  <div className="h-3 bg-foreground/5 m-4 rounded" />
                  <div className="h-3 bg-foreground/5 mx-4 mb-3 rounded w-2/3" />
                  <div className="grid grid-cols-3 gap-2 mx-4">
                    <div className="h-16 bg-foreground/5 rounded" />
                    <div className="h-16 bg-foreground/5 rounded" />
                    <div className="h-16 bg-foreground/5 rounded" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <span className="text-muted-foreground text-xs font-medium tracking-widest uppercase">{project.category}</span>
                <h3 className="text-foreground font-bold text-xl mt-1 group-hover:text-foreground/80 transition-colors">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
