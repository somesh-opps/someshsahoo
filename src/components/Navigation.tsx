import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Moon, Menu, X, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Work", path: "/projects" },
    { label: "Experience", path: "/#experience" },
    { label: "Achievements", path: "/achievements" },
    { label: "Certificates", path: "/certificates" },
    { label: "Guestbook", path: "/guestbook" }
  ];

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // On homepage, FloatingNav in PortfolioSections handles nav
  if (isHomePage) return null;

  return (
    <>
      <header className="fixed inset-x-0 top-6 z-50 px-5 sm:px-8 lg:px-12">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Link
            to="/"
            aria-label="Toggle theme / Home"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-foreground/10 bg-card/75 text-foreground shadow-[0_16px_45px_hsl(var(--background)/0.45)] backdrop-blur-xl transition hover:border-primary/35 hover:text-primary"
          >
            <Moon className="h-5 w-5" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex justify-self-center overflow-x-auto rounded-full border border-foreground/10 bg-card/75 p-1.5 shadow-[0_16px_45px_hsl(var(--background)/0.45)] backdrop-blur-xl">
            <div className="flex min-w-max items-center gap-1.5">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path || (item.path !== "/" && location.pathname.startsWith(item.path));
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition hover:text-foreground ${
                      isActive ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="floating-nav-active-pill"
                        className="absolute inset-0 rounded-full bg-secondary/25"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                    <span className="relative z-[1]">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="hidden lg:flex shrink-0 items-center gap-3">
            <Button asChild className="h-11 rounded-full border border-foreground/10 bg-card/75 px-6 text-sm text-foreground shadow-[0_16px_45px_hsl(var(--background)/0.45)] backdrop-blur-xl hover:border-primary/35 hover:bg-card">
              <Link to="/#contact">Contact</Link>
            </Button>
            <Button asChild className="h-11 rounded-full bg-primary/10 text-primary hover:bg-primary/20">
              <Link to="/resume">Resume</Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground/10 bg-card/75 text-foreground shadow-[0_16px_45px_hsl(var(--background)/0.45)] backdrop-blur-xl lg:hidden"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 pt-28 backdrop-blur-lg lg:hidden"
          >
            <nav className="flex flex-col items-center gap-6 px-6 pb-20">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-2xl font-semibold ${
                    location.pathname === item.path ? "text-primary" : "text-foreground/80"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/#contact"
                className="text-2xl font-semibold text-foreground/80"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
              <Button asChild className="mt-8 w-full max-w-sm rounded-full bg-primary/20 py-6 text-lg text-primary hover:bg-primary/30">
                <Link to="/resume">
                  <Download className="mr-2 h-5 w-5" /> View Resume
                </Link>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
