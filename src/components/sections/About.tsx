import { motion } from "framer-motion"
import { Card, CardContent } from "../ui/card"
import { Badge } from "../ui/badge"
import { Database, Layout, Monitor, Wrench } from "lucide-react"

export default function About() {
  return (
    <section id="about" className="py-12 md:py-20 px-4 md:px-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative mb-16 flex flex-col items-center justify-center">
          <div className="absolute inset-0 flex items-center justify-center -z-10 opacity-50">
            <svg viewBox="0 0 1000 200" className="w-full max-w-4xl" preserveAspectRatio="none">
              <path d="M 0,100 Q 250,50 500,100 T 1000,100" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary/20" />
              <path d="M 0,100 Q 250,50 500,100 T 1000,100" fill="none" stroke="url(#neonGradient)" strokeWidth="4" className="drop-shadow-[0_0_15px_rgba(37,99,235,0.8)]" />
              <defs>
                <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="50%" stopColor="hsl(var(--primary))" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <h2 className="text-4xl font-black mb-2 bg-background px-6 py-2 rounded-full border border-border/50 shadow-lg">About & Environment</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card className="md:col-span-2 overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-[0_0_20px_rgba(37,99,235,0.1)] transition-shadow">
            <CardContent className="p-8 h-full flex flex-col justify-center">
              <h3 className="text-xl font-semibold mb-4">Background</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                I am Septiyan Bintang Ramadhan Putra, a passionate Web and Mobile Developer currently in Class 12 RPL 2 at SMKN 1 Bondowoso. I am undertaking my Industrial Internship (PKL) where I apply my theoretical knowledge to real-world applications.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-primary/20 text-primary">Web Developer</Badge>
                <Badge variant="outline" className="border-primary/20 text-primary">Mobile Developer</Badge>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-[0_0_20px_rgba(37,99,235,0.1)] transition-shadow">
            <CardContent className="p-8 h-full flex flex-col justify-center">
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Monitor className="w-5 h-5 text-primary" /> Setup
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">OS Environment</p>
                  <p className="font-medium text-foreground">Ubuntu Linux</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Hardware</p>
                  <p className="font-medium text-foreground">Laptop HP G20</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Primary Tool</p>
                  <p className="font-medium text-foreground">Antigravity</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl hover:border-primary/50 transition-all group">
            <CardContent className="p-6 flex flex-col h-full">
              <div className="mb-4 bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Layout className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold text-lg mb-2">Frontend</h4>
              <div className="flex flex-wrap gap-2 mt-auto">
                <Badge variant="secondary" className="bg-secondary/50">React</Badge>
                <Badge variant="secondary" className="bg-secondary/50">Tailwind CSS</Badge>
                <Badge variant="secondary" className="bg-secondary/50">Vite</Badge>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl hover:border-primary/50 transition-all group">
            <CardContent className="p-6 flex flex-col h-full">
              <div className="mb-4 bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Database className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold text-lg mb-2">Backend</h4>
              <div className="flex flex-wrap gap-2 mt-auto">
                <Badge variant="secondary" className="bg-secondary/50">Laravel</Badge>
                <Badge variant="secondary" className="bg-secondary/50">MySQL</Badge>
                <Badge variant="secondary" className="bg-secondary/50">PostgreSQL</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl hover:border-primary/50 transition-all group">
            <CardContent className="p-6 flex flex-col h-full">
              <div className="mb-4 bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>
              </div>
              <h4 className="font-semibold text-lg mb-2">Mobile</h4>
              <div className="flex flex-wrap gap-2 mt-auto">
                <Badge variant="secondary" className="bg-secondary/50">Flutter</Badge>
                <Badge variant="secondary" className="bg-secondary/50">Dart</Badge>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl hover:border-primary/50 transition-all group">
            <CardContent className="p-6 flex flex-col h-full">
              <div className="mb-4 bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Wrench className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold text-lg mb-2">System & Tools</h4>
              <div className="flex flex-wrap gap-2 mt-auto">
                <Badge variant="secondary" className="bg-secondary/50">Ubuntu Linux</Badge>
                <Badge variant="secondary" className="bg-secondary/50">Git</Badge>
                <Badge variant="secondary" className="bg-secondary/50">Antigravity</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </section>
  )
}
