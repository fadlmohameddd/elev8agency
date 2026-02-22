const Footer = () => {
  return (
    <footer className="relative z-10 w-full px-4 md:px-12 py-12 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Logo */}
          <div>
            <div className="text-foreground font-bold text-xl tracking-tight mb-3">
              <span className="text-2xl">S</span>ystem<span className="text-muted-foreground">forge</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Digital infrastructure for ambitious teams.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-foreground font-semibold text-sm mb-4">Services</h4>
            <ul className="space-y-2">
              {["Websites", "Web Apps", "Mobile Apps", "Media Buying"].map((s) => (
                <li key={s}>
                  <a href="#services" className="text-muted-foreground text-sm hover:text-foreground transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-foreground font-semibold text-sm mb-4">Company</h4>
            <ul className="space-y-2">
              {["Work", "Process", "About", "Contact"].map((s) => (
                <li key={s}>
                  <a href={`#${s.toLowerCase()}`} className="text-muted-foreground text-sm hover:text-foreground transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-foreground font-semibold text-sm mb-4">Connect</h4>
            <ul className="space-y-2">
              {["Twitter", "LinkedIn", "Dribbble", "GitHub"].map((s) => (
                <li key={s}>
                  <a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-6 text-center">
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} Systemforge. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
