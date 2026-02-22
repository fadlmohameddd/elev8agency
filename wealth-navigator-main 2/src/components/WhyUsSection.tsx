import { Layers, Zap, Handshake, Rocket } from "lucide-react";

const values = [
  {
    icon: Layers,
    title: "System-first thinking",
    desc: "We build infrastructure, not just interfaces.",
  },
  {
    icon: Zap,
    title: "Fast execution",
    desc: "From concept to live product in weeks, not months.",
  },
  {
    icon: Handshake,
    title: "Long-term partners",
    desc: "We grow with you beyond the initial launch.",
  },
  {
    icon: Rocket,
    title: "Built for growth",
    desc: "Every system is designed to scale from day one.",
  },
];

const WhyUsSection = () => {
  return (
    <section id="about" className="relative z-10 w-full px-4 md:px-12 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <p className="text-muted-foreground text-sm font-medium tracking-widest uppercase mb-4">Why us</p>
          <h2 className="text-foreground font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight">
            Built Different
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div key={i} className="text-center">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mx-auto mb-4">
                <v.icon className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="text-foreground font-semibold text-lg mb-2">{v.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
