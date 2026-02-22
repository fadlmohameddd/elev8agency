const HeroContent = () => {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 pt-32 pb-8 flex-1">
      {/* Glass pill tag */}
      <div className="glass-pill rounded-full px-5 py-2 mb-8">
        <span className="text-foreground text-xs sm:text-sm font-medium tracking-wide">
          Product Studio for Ambitious Teams
        </span>
      </div>

      {/* Headline */}
      <h1 className="text-foreground font-bold leading-[0.95] tracking-tight text-5xl sm:text-7xl md:text-8xl lg:text-[100px] max-w-5xl mb-6">
        Build Digital Infrastructure That Scales
      </h1>

      {/* Subtitle */}
      <p className="text-foreground/60 text-base sm:text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
        We design, build, and grow digital products — from high-converting websites to internal systems, apps, and media buying.
      </p>

      {/* CTAs */}
      <div className="flex items-center gap-4">
        <button className="bg-primary text-primary-foreground px-8 py-3.5 rounded-full text-base font-semibold hover:scale-105 transition-transform duration-200">
          Start a Project
        </button>
        <a href="#work" className="text-foreground/70 hover:text-foreground text-base font-medium transition-colors border border-border px-8 py-3.5 rounded-full hover:border-foreground/30">
          View our work
        </a>
      </div>
    </div>
  );
};

export default HeroContent;
