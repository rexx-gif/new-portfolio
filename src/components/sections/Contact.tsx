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
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Message sent!",
        description: "Thanks for reaching out. I'll get back to you soon.",
      })
      ;(e.target as HTMLFormElement).reset()
    }, 1000)
  }

  return (
    <section id="contact" className="py-10 md:py-16 px-4 md:px-8 max-w-3xl mx-auto scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-12 relative">
          <div className="inline-block font-mono text-sm text-primary/80 mb-4 bg-primary/10 px-4 py-1 rounded-full border border-primary/20">
            {t('contact.badge')}
          </div>
          <h2 className="text-4xl font-black mb-4 tracking-tight">{t('contact.title')}</h2>
          <p className="text-muted-foreground text-lg mb-6">
            {t('contact.subtitle')}
          </p>
          <div className="flex items-center justify-center gap-4">
            <motion.a 
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:putra@example.com" 
              className="w-12 h-12 flex items-center justify-center rounded-full bg-card border border-border shadow-lg hover:border-primary hover:text-primary transition-all duration-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/6281234567890" 
              target="_blank" rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-card border border-border shadow-lg hover:border-green-500 hover:text-green-500 transition-all duration-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              href="https://instagram.com/putra" 
              target="_blank" rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-card border border-border shadow-lg hover:border-pink-500 hover:text-pink-500 transition-all duration-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/rexx-gif" 
              target="_blank" rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-card border border-border shadow-lg hover:border-purple-500 hover:text-purple-500 transition-all duration-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            </motion.a>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6 relative group w-full mt-8">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-transparent to-primary/20 rounded-[2rem] blur-lg opacity-50 group-hover:opacity-100 transition duration-1000"></div>
          <div className="relative bg-card/60 p-8 md:p-10 rounded-[2rem] border border-border/50 backdrop-blur-xl shadow-2xl flex flex-col justify-between">
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-muted-foreground ml-1">Name</Label>
                  <Input id="name" placeholder="John Doe" required className="bg-background/40 border-border/50 focus-visible:ring-primary/50 h-12 rounded-xl transition-all hover:bg-background/60" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-muted-foreground ml-1">Email</Label>
                  <Input id="email" type="email" placeholder="john@example.com" required className="bg-background/40 border-border/50 focus-visible:ring-primary/50 h-12 rounded-xl transition-all hover:bg-background/60" />
                </div>
              </div>
              <div className="space-y-2 mb-8">
                <Label htmlFor="message" className="text-muted-foreground ml-1">Message</Label>
                <Textarea 
                  id="message" 
                  placeholder="Execute command: send_message --text '...'" 
                  required 
                  className="min-h-[180px] bg-background/40 border-border/50 focus-visible:ring-primary/50 rounded-xl transition-all hover:bg-background/60 resize-none p-4 font-mono text-sm" 
                />
              </div>
            </div>
            
            <div className="flex justify-end mt-auto pt-2">
              <Button type="submit" className="w-full md:w-auto px-8 h-12 rounded-xl font-medium shadow-[0_0_20px_rgba(37,99,235,0.2)] hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all font-mono" disabled={loading}>
                {loading ? "Executing..." : "./send.sh"}
              </Button>
            </div>
          </div>
        </form>

      </motion.div>
    </section>
  )
}
