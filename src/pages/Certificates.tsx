import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Maximize2 } from "lucide-react";
import { certificates } from "../data/certificates";
import { Button } from "@/components/ui/button";

const categories = ["All", ...Array.from(new Set(certificates.map((c) => c.category)))];

export default function Certificates() {
  const [filter, setFilter] = useState("All");
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  const filtered = filter === "All" ? certificates : certificates.filter((c) => c.category === filter);

  useEffect(() => {
    document.title = "Certificates | Somesh Kumar Sahoo";
  }, []);

  useEffect(() => {
    if (selectedCert) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCert]);

  const activeCert = certificates.find((c) => c.id === selectedCert);

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground pt-32 pb-24">
      <div className="hero-grid absolute inset-0 opacity-25 pointer-events-none" />
      <section className="relative px-5 sm:px-8 lg:px-12">
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-primary">Continuous Learning</p>
            <h1 className="text-5xl font-bold leading-none text-foreground sm:text-7xl">My <span className="text-primary">Certificates</span></h1>
          </div>

          <div className="mb-12 flex flex-wrap items-center justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full border px-5 py-2 text-sm font-semibold transition-all ${
                  filter === cat
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-foreground/10 bg-card/40 text-muted-foreground hover:border-foreground/20 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {filtered.map((cert, index) => (
                <motion.article
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={cert.id}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-card/40 hover:border-primary/30"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted/20">
                    {cert.image ? (
                      <img 
                        src={cert.image} 
                        alt={cert.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-8 text-center text-muted-foreground bg-primary-foreground/5">
                        <span className="font-serif text-lg opacity-50">Certificate Image Unavailable</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-background/0 transition-colors group-hover:bg-background/20" />
                    <button 
                      onClick={() => setSelectedCert(cert.id)}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-50 rounded-full bg-background/90 p-3 text-foreground opacity-0 shadow-xl transition-all group-hover:scale-100 group-hover:opacity-100"
                      aria-label="View Certificate"
                    >
                      <Maximize2 className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="flex flex-col p-6 flex-grow">
                    <span className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">{cert.category}</span>
                    <h2 className="mb-2 text-xl font-bold leading-tight">{cert.title}</h2>
                    <p className="mt-auto text-sm text-muted-foreground">{cert.issuer}</p>
                    <p className="mt-1 text-xs text-muted-foreground/60">{cert.date}</p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-md p-4 sm:p-8"
            onClick={() => setSelectedCert(null)}
          >
            <div className="absolute right-6 top-6 z-[110]">
              <button 
                className="rounded-full bg-card/50 p-3 text-foreground hover:bg-card hover:text-primary transition-colors border border-foreground/10"
                onClick={() => setSelectedCert(null)}
                aria-label="Close modal"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-card shadow-2xl"
            >
              <div className="relative flex-grow bg-muted/10 min-h-[50vh] flex items-center justify-center p-4">
                 {activeCert.image ? (
                    <img 
                      src={activeCert.image} 
                      alt={activeCert.title}
                      className="max-h-[65vh] w-auto object-contain rounded-lg shadow-lg"
                    />
                  ) : (
                    <div className="text-center text-muted-foreground p-12">
                      <p className="font-serif text-2xl mb-4">No image available</p>
                      <p className="text-sm">Metadata for this certificate was recorded without an image asset.</p>
                    </div>
                  )}
              </div>
              <div className="border-t border-foreground/10 p-6 sm:p-8 bg-card flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h3 className="text-2xl font-bold">{activeCert.title}</h3>
                  <p className="mt-1 text-muted-foreground">{activeCert.issuer} • {activeCert.date}</p>
                  {activeCert.credentialId && (
                    <p className="mt-1 text-xs text-muted-foreground/70">Credential ID: {activeCert.credentialId}</p>
                  )}
                </div>
                {(activeCert.verificationUrl || activeCert.url) && (activeCert.verificationUrl || activeCert.url) !== "#" && (
                  <Button asChild className="shrink-0 bg-primary/10 text-primary hover:bg-primary/20">
                    <a href={activeCert.verificationUrl || activeCert.url} target="_blank" rel="noopener noreferrer">
                      Verify Credential <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
