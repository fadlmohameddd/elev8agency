const CtaSection = () => {
  return (
    <section id="contact" className="relative z-10 w-full px-4 md:px-12 py-32">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-foreground font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight mb-6">
          Let's build something serious
        </h2>
        <p className="text-muted-foreground text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
          Tell us what you're building and we'll take it from there.
        </p>
        <button className="bg-primary text-primary-foreground px-10 py-4 rounded-full text-base font-semibold hover:scale-105 transition-transform duration-200">
          Start a Project
        </button>
      </div>
    </section>
  );
};

export default CtaSection;
