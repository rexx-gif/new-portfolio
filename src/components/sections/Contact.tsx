import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "../ui/button"
import { Input, Textarea, Label } from "../ui/forms"
import { useToast } from "../ui/use-toast"
import { useLanguage } from "../../hooks/use-language"

export default function Contact() {
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()
  const { t } = useLanguage()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Message sent!",
        description: "Thanks for reaching out. I'll get back to you soon.",
      })
        ; (e.target as HTMLFormElement).reset()
    }, 1000)
  }

  return (
    <section id="contact" className="py-16 md:py-24 px-4 md:px-8 max-w-3xl mx-auto scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-10">
          <p className="text-xs text-muted-foreground tracking-wide uppercase mb-3">
            {t('contact.badge')}
          </p>
          <h2 className="text-3xl font-bold tracking-tight mb-3">{t('contact.title')}</h2>
          <p className="text-muted-foreground text-sm mb-6 max-w-md mx-auto">
            {t('contact.subtitle')}
          </p>
          <div className="flex items-center justify-center gap-2">
            <a
              href="mailto:putra@example.com"
              className="w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
            </a>
            <a
              href="https://wa.me/6281234567890"
              target="_blank" rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
            </a>
            <a
              href="https://instagram.com/putra"
              target="_blank" rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
            </a>
            <a
              href="https://github.com/rexx-gif"
              target="_blank" rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 w-full mt-8">
          <div className="bg-card/70 backdrop-blur-md p-6 md:p-8 rounded-2xl border border-border/80 shadow-xl shadow-black/5 flex flex-col justify-between">
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-1.5">
                  <Label htmlFor="name" className="text-xs text-muted-foreground font-medium">Name</Label>
                  <Input id="name" placeholder="John Doe" required className="bg-background/80 border-border/80 h-10 rounded-xl text-sm" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-xs text-muted-foreground font-medium">Email</Label>
                  <Input id="email" type="email" placeholder="john@example.com" required className="bg-background/80 border-border/80 h-10 rounded-xl text-sm" />
                </div>
              </div>
              <div className="space-y-1.5 mb-6">
                <Label htmlFor="message" className="text-xs text-muted-foreground font-medium">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Tell me about your project..."
                  required
                  className="min-h-[160px] bg-background/80 border-border/80 rounded-xl text-sm resize-none p-3"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <Button type="submit" className="w-full md:w-auto px-7 h-11 rounded-full text-sm font-semibold shadow-md" disabled={loading}>
                {loading ? "Sending..." : "Send Message"}
              </Button>
            </div>
          </div>
        </form>

      </motion.div>
    </section>
  )
}
