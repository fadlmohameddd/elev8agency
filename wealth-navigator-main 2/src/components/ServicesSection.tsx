import { Globe, LayoutDashboard, Smartphone, TrendingUp } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Websites",
    subtitle: "High-converting marketing sites and landing pages.",
    details: ["Marketing sites", "Landing pages", "Corporate websites", "E-commerce"],
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    icon: LayoutDashboard,
    title: "Web Apps",
    subtitle: "Dashboards, internal systems, SaaS tools.",
    details: ["Admin dashboards", "SaaS platforms", "Internal tools", "Client portals"],
    gradient: "from-violet-500/20 to-purple-500/20",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    subtitle: "iOS and Android apps built for real usage.",
    details: ["Native iOS", "Native Android", "Cross-platform", "App Store launch"],
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
  {
    icon: TrendingUp,
    title: "Media Buying",
    subtitle: "Paid ads, funnels, and growth systems.",
    details: ["Meta Ads", "Google Ads", "Funnel design", "Performance tracking"],
    gradient: "from-orange-500/20 to-amber-500/20",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="relative z-10 w-full px-4 md:px-12 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <p className="text-muted-foreground text-sm font-medium tracking-widest uppercase mb-4">What we build</p>
          <h2 className="text-foreground font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight">
            Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className="glass-card rounded-2xl p-8 group hover:border-foreground/20 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6`}>
                <service.icon className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="text-foreground font-bold text-2xl mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-base mb-6">{service.subtitle}</p>
              <div className="grid grid-cols-2 gap-2">
                {service.details.map((detail, j) => (
                  <span key={j} className="text-foreground/50 text-sm">
                    {detail}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
