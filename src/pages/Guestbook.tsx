import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, MessageSquare, Loader2, Link2, Github, Linkedin, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getApprovedEntries, submitGuestbookEntry } from "../services/guestbook";
import { isSupabaseConfigured } from "../lib/supabase";
import { GuestbookEntry } from "../data/guestbookTypes";
import { toast } from "sonner";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const guestbookSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(60, "Name must be under 60 characters"),
  role: z.string().max(100).optional(),
  message: z.string().min(5, "Message must be at least 5 characters").max(400, "Message must be under 400 characters"),
  website: z.union([z.string().url("Must be a valid URL").optional(), z.literal("")]),
  github: z.union([z.string().url("Must be a valid URL").optional(), z.literal("")]),
  linkedin: z.union([z.string().url("Must be a valid URL").optional(), z.literal("")]),
  honeypot: z.string().max(0, "Invalid submission").optional(), // Anti-spam
});

type GuestbookFormValues = z.infer<typeof guestbookSchema>;

export default function Guestbook() {
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = "Guestbook | Somesh Kumar Sahoo";
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<GuestbookFormValues>({
    resolver: zodResolver(guestbookSchema),
  });

  useEffect(() => {
    async function fetchEntries() {
      setIsLoading(true);
      const data = await getApprovedEntries();
      setEntries(data);
      setIsLoading(false);
    }
    // Only attempt to fetch if the VITE_SUPABASE_URL is defined, 
    // otherwise it might crash immediately if the user hasn't set it up.
    if (isSupabaseConfigured) {
      fetchEntries();
    } else {
      setIsLoading(false);
    }
  }, []);

  const onSubmit = async (data: GuestbookFormValues) => {
    if (data.honeypot) return; // Spam detected
    
    setIsSubmitting(true);
    try {
      if (!isSupabaseConfigured) {
        throw new Error("Guestbook is getting connected. Submissions are temporarily unavailable.");
      }
      
      const entryToSubmit = {
        name: data.name.trim(),
        role: data.role?.trim(),
        message: data.message.trim(),
        website: data.website?.trim(),
        github: data.github?.trim(),
        linkedin: data.linkedin?.trim(),
      };
      
      await submitGuestbookEntry(entryToSubmit);
      setSubmitted(true);
      reset();
      toast.success("Your note has been received and is pending approval.");
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground pt-32 pb-24">
      <section className="relative px-5 sm:px-8 lg:px-12">
        <div className="hero-grid absolute inset-0 opacity-25" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,hsl(var(--primary)/0.08),transparent_42%)] pointer-events-none" />
        
        <motion.div className="relative z-10 mx-auto max-w-6xl" initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7, ease: "easeOut" }}>
          <div className="mb-16 text-center">
            <h1 className="text-5xl font-bold leading-none text-foreground sm:text-6xl mb-4">Leave a <span className="text-primary">Note</span></h1>
            <p className="text-lg text-muted-foreground">Say hello, share an idea, or leave a message for the next visitor.</p>
          </div>

          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            
            <div className="space-y-8">
               <div className="bg-card/40 border border-foreground/10 rounded-2xl p-8 backdrop-blur-sm">
                 <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><MessageSquare className="h-5 w-5 text-primary"/> Sign the Guestbook</h2>
                 <p className="text-muted-foreground mb-6 leading-relaxed">
                   Thank you for visiting my portfolio! Feel free to leave a trace of your visit. It could be feedback on my work, a potential collaboration, or just a friendly hello.
                 </p>
                 <div className="flex items-center gap-4 text-sm font-medium text-foreground/80">
                   <div className="px-4 py-2 bg-primary/10 rounded-full text-primary">
                     {entries.length} Approved {entries.length === 1 ? 'Note' : 'Notes'}
                   </div>
                 </div>
               </div>

               <div className="space-y-6">
                 {isLoading ? (
                   <div className="flex justify-center p-8"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
                 ) : entries.length > 0 ? (
                   entries.map(entry => (
                     <motion.div key={entry.id} className="bg-card/20 border border-foreground/5 rounded-xl p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                       <p className="text-foreground/90 leading-relaxed italic">"{entry.message}"</p>
                       <div className="mt-4 flex items-center justify-between">
                         <div>
                           <p className="font-semibold text-sm">{entry.name}</p>
                           {entry.role && <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5"><Briefcase className="h-3 w-3"/> {entry.role}</p>}
                         </div>
                         <div className="flex items-center gap-2">
                            {entry.website && <a href={entry.website} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Link2 className="h-4 w-4"/></a>}
                            {entry.github && <a href={entry.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Github className="h-4 w-4"/></a>}
                            {entry.linkedin && <a href={entry.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Linkedin className="h-4 w-4"/></a>}
                         </div>
                       </div>
                     </motion.div>
                   ))
                                   ) : !isSupabaseConfigured ? (
                    <div className="text-center p-8 text-muted-foreground text-sm border border-dashed border-foreground/10 rounded-xl">
                      Guestbook is getting connected. Messages will appear here soon.
                    </div>
                  ) : (
                    <div className="text-center p-8 text-muted-foreground text-sm border border-dashed border-foreground/10 rounded-xl">
                      No notes yet. Be the first to say hi!
                    </div>
                  )}
               </div>
            </div>

            <div>
              {submitted ? (
                <div className="bg-card/40 border border-primary/20 rounded-2xl p-12 text-center backdrop-blur-sm h-full flex flex-col items-center justify-center">
                  <div className="h-16 w-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                    <Send className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Note Received!</h3>
                  <p className="text-muted-foreground mb-8">Your message has been securely captured and is pending review. It will appear here once approved.</p>
                  <Button variant="outline" onClick={() => setSubmitted(false)}>Submit Another</Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="bg-card/40 border border-foreground/10 rounded-2xl p-6 sm:p-8 backdrop-blur-sm shadow-[0_0_60px_hsl(var(--primary)/0.03)] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-50 pointer-events-none" />
                  
                  <div className="relative z-10 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Name *</label>
                        <input {...register("name")} className="w-full rounded-xl border border-foreground/10 bg-background/50 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors" placeholder="John Doe" />
                        {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Role / Company</label>
                        <input {...register("role")} className="w-full rounded-xl border border-foreground/10 bg-background/50 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors" placeholder="Software Engineer at TechCorp" />
                        {errors.role && <p className="text-xs text-red-500">{errors.role.message}</p>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Message *</label>
                      <textarea {...register("message")} className="w-full rounded-xl border border-foreground/10 bg-background/50 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors min-h-[120px] resize-y" placeholder="Just dropping by to say..." />
                      {errors.message && <p className="text-xs text-red-500">{errors.message.message}</p>}
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 pt-2">
                      <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1"><Link2 className="h-3 w-3"/> Website</label>
                        <input {...register("website")} className="w-full rounded-lg border border-foreground/10 bg-background/50 px-3 py-2 text-xs focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors" placeholder="https://..." />
                        {errors.website && <p className="text-[10px] text-red-500">{errors.website.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1"><Github className="h-3 w-3"/> GitHub</label>
                        <input {...register("github")} className="w-full rounded-lg border border-foreground/10 bg-background/50 px-3 py-2 text-xs focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors" placeholder="https://github.com/..." />
                        {errors.github && <p className="text-[10px] text-red-500">{errors.github.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1"><Linkedin className="h-3 w-3"/> LinkedIn</label>
                        <input {...register("linkedin")} className="w-full rounded-lg border border-foreground/10 bg-background/50 px-3 py-2 text-xs focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors" placeholder="https://linkedin.com/in/..." />
                        {errors.linkedin && <p className="text-[10px] text-red-500">{errors.linkedin.message}</p>}
                      </div>
                    </div>

                    <input type="text" {...register("honeypot")} className="hidden" tabIndex={-1} autoComplete="off" />

                    <Button type="submit" disabled={isSubmitting || !isSupabaseConfigured} className="w-full h-12 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 mt-4 text-base font-semibold disabled:opacity-50">
                      {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin"/> Sending...</> : !isSupabaseConfigured ? <><Send className="mr-2 h-4 w-4"/> Unavailable</> : <><Send className="mr-2 h-4 w-4"/> Sign Guestbook</>}
                    </Button>
                  </div>
                </form>
              )}
            </div>

          </div>
        </motion.div>
      </section>
    </main>
  );
}
