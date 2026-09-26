/**
 * GlobalNavbar — single source of truth for navigation across every route.
 *
 * Structure (desktop):
 *   LEFT   : Moon / theme-toggle button
 *   CENTER : pill nav  [ About | Experience | Skills | Projects | Contact | | Achievements | Certificates | Guestbook ]
 *   RIGHT  : Resume button
 *
 * Active-state logic:
 *   • On /  → scroll-spy drives which of the 5 homepage sections is active
 *   • On other routes → match by pathname
 *
 * Cross-route anchor links (e.g. "About" clicked from /achievements):
 *   → navigate to /#about then the browser's scroll-behaviour handles the rest.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useSpring, useTransform, useVelocity, useReducedMotion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

// ─── Types ───────────────────────────────────────────────────────────────────

type ScrollItem = { label: string; id: string };
type PageLink   = { label: string; path: string };

// ─── Constants (the ONE definition of nav links) ─────────────────────────────

const SCROLL_ITEMS: ScrollItem[] = [
  { label: "About",      id: "about"      },
  { label: "Experience", id: "experience" },
  { label: "Skills",     id: "skills"     },
  { label: "Projects",   id: "projects"   },
  { label: "Contact",    id: "contact"    },
];

const PAGE_LINKS: PageLink[] = [
  { label: "Achievements", path: "/achievements" },
  { label: "Certificates", path: "/certificates" },
  { label: "Guestbook",    path: "/guestbook"    },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function ElasticNavIndicator({ activeRect }: { activeRect: { left: number; width: number; opacity: number } }) {
  const prefersReducedMotion = useReducedMotion();
  
  const x = useSpring(activeRect.left, { 
    stiffness: prefersReducedMotion ? 1000 : 400, 
    damping: prefersReducedMotion ? 100 : 28, 
    mass: 1 
  });
  const width = useSpring(activeRect.width, { 
    stiffness: prefersReducedMotion ? 1000 : 400, 
    damping: prefersReducedMotion ? 100 : 28, 
    mass: 1 
  });
  
  const xVelocity = useVelocity(x);
  
  const scaleX = useTransform(xVelocity, [-2000, 0, 2000], prefersReducedMotion ? [1, 1, 1] : [1.25, 1, 1.25]);
  const scaleY = useTransform(xVelocity, [-2000, 0, 2000], prefersReducedMotion ? [1, 1, 1] : [0.85, 1, 0.85]);

  useEffect(() => {
    x.set(activeRect.left);
    width.set(activeRect.width);
  }, [activeRect, x, width]);

  return (
    <motion.div
      className="absolute top-0 bottom-0 rounded-full bg-secondary/25 origin-center pointer-events-none"
      style={{
        left: x,
        width: width,
        scaleX,
        scaleY,
        opacity: activeRect.opacity
      }}
    />
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export function GlobalNavbar() {
  const location  = useLocation();
  const navigate  = useNavigate();
  const isHome    = location.pathname === "/";

  // ── Scroll-spy (homepage only) ──────────────────────────────────────────
  const [activeScrollId, setActiveScrollId] = useState<string>(SCROLL_ITEMS[0].id);

  useEffect(() => {
    if (!isHome) return;

    const update = () => {
      const triggerLine = window.scrollY + window.innerHeight * 0.33;
      let current = SCROLL_ITEMS[0].id;
      for (const item of SCROLL_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= triggerLine) current = item.id;
      }
      setActiveScrollId(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [isHome]);

  // ── Active state helpers ────────────────────────────────────────────────
  const isScrollItemActive = (item: ScrollItem) =>
    isHome && activeScrollId === item.id;

  const isPageLinkActive = (link: PageLink) => {
    if (link.path === "/projects") {
      return (
        location.pathname === "/projects" ||
        location.pathname.startsWith("/projects/")
      );
    }
    return location.pathname === link.path;
  };

  const activeKey = useMemo(() => {
    if (isHome) return activeScrollId;
    const activePage = PAGE_LINKS.find(isPageLinkActive);
    return activePage ? activePage.path : "";
  }, [isHome, activeScrollId, location.pathname]);

  const navRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<Map<string, HTMLElement>>(new Map());
  const [activeRect, setActiveRect] = useState({ left: 0, width: 0, opacity: 0 });

  useEffect(() => {
    const update = () => {
      const el = itemsRef.current.get(activeKey);
      if (el && navRef.current) {
        setActiveRect({
          left: el.offsetLeft,
          width: el.offsetWidth,
          opacity: 1
        });
      } else {
        setActiveRect(prev => ({ ...prev, opacity: 0 }));
      }
    };
    
    update();
    
    const observer = new ResizeObserver(() => {
      requestAnimationFrame(update);
    });
    if (navRef.current) observer.observe(navRef.current);
    return () => observer.disconnect();
  }, [activeKey]);

  // ── Cross-route anchor navigation ───────────────────────────────────────
  const handleScrollItemClick = (item: ScrollItem) => {
    if (isHome) {
      setActiveScrollId(item.id);
      scrollToId(item.id);
    } else {
      // Navigate to home first; the hash triggers native scroll
      navigate(`/#${item.id}`);
    }
    setMobileOpen(false);
  };

  // ── Theme toggle (local dark/light) ─────────────────────────────────────
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark") ||
    !document.documentElement.classList.contains("light")
  );

  const toggleTheme = () => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.remove("dark");
      root.classList.add("light");
      setIsDark(false);
    } else {
      root.classList.remove("light");
      root.classList.add("dark");
      setIsDark(true);
    }
  };

  // ── Mobile menu ─────────────────────────────────────────────────────────
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // ── Shared button/pill styles ────────────────────────────────────────────
  const pillBase =
    "relative rounded-full px-4 py-2.5 text-sm font-semibold transition hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  return (
    <>
      {/* ── Desktop / Tablet Header ───────────────────────────────────── */}
      <header className="fixed inset-x-0 top-6 z-50 px-5 sm:px-8 lg:px-12">
        <nav
          className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4"
          aria-label="Main navigation"
        >
          {/* LEFT — theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-foreground/10 bg-card/75 text-foreground shadow-[0_16px_45px_hsl(var(--background)/0.45)] backdrop-blur-xl transition hover:border-primary/35 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {isDark ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </button>

          {/* CENTER — pill nav (hidden on mobile, shown lg+) */}
          <div className="hidden lg:flex justify-self-center overflow-x-auto rounded-full border border-foreground/10 bg-card/75 p-1.5 shadow-[0_16px_45px_hsl(var(--background)/0.45)] backdrop-blur-xl">
            <div className="relative flex min-w-max items-center gap-1.5" ref={navRef}>
              <ElasticNavIndicator activeRect={activeRect} />

              {/* Homepage scroll-section links */}
              {SCROLL_ITEMS.map((item) => {
                const active = isScrollItemActive(item);
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      if (el) itemsRef.current.set(item.id, el);
                    }}
                    onClick={() => handleScrollItemClick(item)}
                    aria-current={active ? "page" : undefined}
                    className={`${pillBase} ${active ? "text-foreground" : "text-muted-foreground"}`}
                  >
                    <span className="relative z-[1]">{item.label}</span>
                  </button>
                );
              })}

              {/* Divider */}
              <span className="mx-1 h-4 w-px bg-foreground/15" aria-hidden="true" />

              {/* Dedicated page links */}
              {PAGE_LINKS.map((link) => {
                const active = isPageLinkActive(link);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    ref={(el) => {
                      if (el) itemsRef.current.set(link.path, el);
                    }}
                    aria-current={active ? "page" : undefined}
                    className={`${pillBase} ${active ? "text-foreground" : "text-muted-foreground"}`}
                  >
                    <span className="relative z-[1]">{link.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* RIGHT — Resume button (desktop) + hamburger (mobile) */}
          <div className="flex items-center gap-3">
            {/* Resume button — desktop */}
            <Button
              asChild
              className="hidden h-11 rounded-full border border-primary/20 bg-primary/10 px-6 text-sm text-primary backdrop-blur-xl hover:bg-primary/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:inline-flex"
            >
              <Link to="/resume" aria-label="View resume">
                Resume
              </Link>
            </Button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground/10 bg-card/75 text-foreground shadow-[0_16px_45px_hsl(var(--background)/0.45)] backdrop-blur-xl transition hover:border-primary/35 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile Nav Overlay ─────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 pt-28 backdrop-blur-lg lg:hidden"
          >
            <nav className="flex flex-col items-center gap-6 px-6 pb-20" aria-label="Mobile menu">

              {/* Homepage anchors */}
              {SCROLL_ITEMS.map((item) => {
                const active = isScrollItemActive(item);
                return (
                  <button
                    key={item.id}
                    onClick={() => handleScrollItemClick(item)}
                    aria-current={active ? "page" : undefined}
                    className={`text-2xl font-semibold transition ${
                      active ? "text-primary" : "text-foreground/80 hover:text-foreground"
                    } focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
                  >
                    {item.label}
                  </button>
                );
              })}

              {/* Divider */}
              <span className="h-px w-16 bg-foreground/10" aria-hidden="true" />

              {/* Page links */}
              {PAGE_LINKS.map((link) => {
                const active = isPageLinkActive(link);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`text-2xl font-semibold transition ${
                      active ? "text-primary" : "text-foreground/80 hover:text-foreground"
                    } focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              {/* Resume CTA */}
              <Button
                asChild
                className="mt-8 w-full max-w-sm rounded-full bg-primary/20 py-6 text-lg text-primary hover:bg-primary/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Link to="/resume" onClick={() => setMobileOpen(false)}>
                  View Resume
                </Link>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
