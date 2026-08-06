import { useEffect, useState } from "react";
import logo from "@/assets/logo.jpg";

const links = [
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#events", label: "Events" },
  { href: "#gallery", label: "Gallery" },
  { href: "#visit", label: "Visit" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/95 backdrop-blur border-b border-gold/20 py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 min-w-0">
          <img
            src={logo}
            alt="J. Reilly's"
            className="h-11 w-11 rounded-full object-cover ring-2 ring-gold/60 shrink-0"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <span className="font-display text-xl sm:text-2xl text-gold truncate tracking-wide">
            J. Reilly's
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm uppercase tracking-widest text-cream/80 hover:text-gold transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#reserve"
            className="bg-gold text-primary-foreground px-5 py-2.5 rounded-sm font-semibold text-sm uppercase tracking-widest hover:bg-[oklch(0.85_0.14_85)] transition-colors"
          >
            Reserve
          </a>
        </nav>

        <button
          className="md:hidden text-gold p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background/98 backdrop-blur border-t border-gold/20 mt-2">
          <div className="flex flex-col px-6 py-4 gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-widest text-cream/90 hover:text-gold py-2"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#reserve"
              onClick={() => setOpen(false)}
              className="bg-gold text-primary-foreground px-5 py-3 rounded-sm font-semibold text-sm uppercase tracking-widest text-center"
            >
              Reserve a Table
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
