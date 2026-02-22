const steps = [
  {
    number: "01",
    title: "Strategy & Discovery",
    desc: "We define goals, map systems, and plan the build.",
  },
  {
    number: "02",
    title: "Design & Build",
    desc: "We craft the UI and engineer the product.",
  },
  {
    number: "03",
    title: "Launch",
    desc: "We deploy, test, and go live with confidence.",
  },
  {
    number: "04",
    title: "Scale & Optimize",
    desc: "We iterate, grow, and improve what's working.",
  },
];

const ProcessSection = () => {
  return (
    <section id="process" className="relative z-10 w-full px-4 md:px-12 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <p className="text-muted-foreground text-sm font-medium tracking-widest uppercase mb-4">Process</p>
          <h2 className="text-foreground font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight">
            How We Work
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="glass-card rounded-2xl p-8 text-center group hover:border-foreground/20 transition-all duration-300">
              <span className="text-foreground/20 font-bold text-5xl block mb-4">{step.number}</span>
              <h3 className="text-foreground font-semibold text-lg mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
