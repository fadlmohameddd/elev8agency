import { Globe, LayoutDashboard, Smartphone, TrendingUp } from "lucide-react";

const capabilities = [
  {
    icon: Globe,
    title: "Websites",
    desc: "High-converting marketing sites and landing pages that drive results.",
  },
  {
    icon: LayoutDashboard,
    title: "Web Apps",
    desc: "Dashboards, internal systems, and SaaS tools built for scale.",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    desc: "iOS and Android apps designed for real-world usage and retention.",
  },
  {
    icon: TrendingUp,
    title: "Media Buying",
    desc: "Paid ads, funnels, and growth systems that deliver ROI.",
  },
];

const FeaturesGrid = () => {
  return (
    <div className="relative z-10 w-full px-4 md:px-12 pb-8">
      <div className="glass-card rounded-2xl p-6 md:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((cap, i) => (
            <div key={i} className="flex flex-col gap-3">
              <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                <cap.icon className="w-5 h-5 text-foreground" />
              </div>
              <h3 className="text-foreground font-semibold text-sm">{cap.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{cap.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturesGrid;
