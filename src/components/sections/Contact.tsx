import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "../ui/button"
import { Input, Textarea, Label } from "../ui/forms"
import { useToast } from "../ui/use-toast"

export default function Contact() {
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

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
    <section id="contact" className="py-12 md:py-20 px-4 md:px-8 max-w-3xl mx-auto scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-12 relative">
          <div className="inline-block font-mono text-sm text-primary/80 mb-4 bg-primary/10 px-4 py-1 rounded-full border border-primary/20">
            echo "Let's Connect"
          </div>
          <h2 className="text-4xl font-black mb-4 tracking-tight">Initiate Connection</h2>
          <p className="text-muted-foreground text-lg">
            Open for collaborations. Drop me a message below.
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6 relative group w-full">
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
