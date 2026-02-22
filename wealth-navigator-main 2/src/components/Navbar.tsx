import { ChevronDown } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5">
      {/* Logo */}
      <div className="text-foreground font-bold text-xl tracking-tight">
        <span className="text-2xl">S</span>ystem<span className="text-muted-foreground">forge</span>
      </div>

      {/* Center Links */}
      <div className="hidden md:flex items-center gap-8">
        <button className="flex items-center gap-1 text-foreground/80 hover:text-foreground transition-opacity text-sm font-medium">
          Services <ChevronDown className="w-3.5 h-3.5" />
        </button>
        <a href="#work" className="text-foreground/80 hover:text-foreground transition-opacity text-sm font-medium">
          Work
        </a>
        <a href="#process" className="text-foreground/80 hover:text-foreground transition-opacity text-sm font-medium">
          Process
        </a>
        <a href="#about" className="text-foreground/80 hover:text-foreground transition-opacity text-sm font-medium">
          About
        </a>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        <a href="#contact" className="hidden sm:block text-foreground/80 hover:text-foreground transition-opacity text-sm font-medium">
          Contact
        </a>
        <button className="bg-primary text-primary-foreground px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity">
          Start a Project
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
