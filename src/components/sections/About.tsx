import { motion } from "framer-motion"
import { Card, CardContent } from "../ui/card"
import { Badge } from "../ui/badge"
import { Database, Layout, Monitor, Wrench } from "lucide-react"
import { useLanguage } from "../../hooks/use-language"

export default function About() {
  const { t } = useLanguage()
  return (
    <section id="about" className="py-10 md:py-16 px-4 md:px-8 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.2 }}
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
          <h2 className="text-3xl font-bold mb-2 bg-background px-6 py-2 rounded-full border border-border/50 shadow-lg">{t('about.title')}</h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(37,99,235,0.2)] transition-all duration-300">
            <CardContent className="p-6 h-full flex flex-col justify-center">
              <h3 className="text-xl font-semibold mb-4">{t('about.background')}</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {t('about.backgroundDesc1')}
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {t('about.backgroundDesc2')}
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-primary/20 text-primary">{t('about.webDev')}</Badge>
                <Badge variant="outline" className="border-primary/20 text-primary">{t('about.mobileDev')}</Badge>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(37,99,235,0.2)] transition-all duration-300">
            <CardContent className="p-6 h-full flex flex-col justify-center">
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Monitor className="w-5 h-5 text-primary" /> {t('about.setup')}
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{t('about.os')}</p>
                  <p className="font-medium text-foreground">Ubuntu Linux</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{t('about.hardware')}</p>
                  <p className="font-medium text-foreground">Laptop HP G20</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{t('about.primaryTool')}</p>
                  <p className="font-medium text-foreground">Antigravity</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:-translate-y-2 hover:border-primary/60 hover:shadow-[0_0_25px_rgba(37,99,235,0.25)] transition-all duration-300 group">
            <CardContent className="p-6 flex flex-col h-full">
              <div className="mb-4 bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Layout className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold text-lg mb-2">{t('about.frontend')}</h4>
              <div className="flex flex-wrap gap-2 mt-auto">
                <Badge variant="secondary" className="bg-secondary/50">HTML</Badge>
                <Badge variant="secondary" className="bg-secondary/50">CSS</Badge>
                <Badge variant="secondary" className="bg-secondary/50">JS</Badge>
                <Badge variant="secondary" className="bg-secondary/50">Tailwind</Badge>
                <Badge variant="secondary" className="bg-secondary/50">React</Badge>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl hover:border-primary/50 transition-all group">
            <CardContent className="p-6 flex flex-col h-full">
              <div className="mb-4 bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Database className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold text-lg mb-2">{t('about.backend')}</h4>
              <div className="flex flex-wrap gap-2 mt-auto">
                <Badge variant="secondary" className="bg-secondary/50">Laravel</Badge>
                <Badge variant="secondary" className="bg-secondary/50">Python</Badge>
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
              <h4 className="font-semibold text-lg mb-2">{t('about.mobile')}</h4>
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
              <h4 className="font-semibold text-lg mb-2">{t('about.system')}</h4>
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
