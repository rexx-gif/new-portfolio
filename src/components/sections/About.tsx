import { motion } from "framer-motion"
import { Card, CardContent } from "../ui/card"
import { Badge } from "../ui/badge"
import { Database, Layout, Monitor, Wrench } from "lucide-react"
import { useLanguage } from "../../hooks/use-language"

export default function About() {
  const { t } = useLanguage()
  return (
    <section id="about" className="py-16 md:py-24 px-4 md:px-8 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight">{t('about.title')}</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          <Card className="border-border/80 bg-card/70 backdrop-blur-md hover:border-foreground/20 transition-all duration-300 rounded-2xl shadow-xl shadow-black/5">
            <CardContent className="p-6 h-full flex flex-col justify-center">
              <h3 className="text-lg font-semibold mb-3 tracking-tight">{t('about.background')}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                {t('about.backgroundDesc1')}
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                {t('about.backgroundDesc2')}
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-border/80 bg-secondary/40 text-foreground text-xs font-normal rounded-full px-3">{t('about.webDev')}</Badge>
                <Badge variant="outline" className="border-border/80 bg-secondary/40 text-foreground text-xs font-normal rounded-full px-3">{t('about.mobileDev')}</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/80 bg-card/70 backdrop-blur-md hover:border-foreground/20 transition-all duration-300 rounded-2xl shadow-xl shadow-black/5">
            <CardContent className="p-6 h-full flex flex-col justify-center">
              <h3 className="text-lg font-semibold mb-5 flex items-center gap-2 tracking-tight">
                <Monitor className="w-4 h-4 text-muted-foreground" /> {t('about.setup')}
              </h3>
              <div className="space-y-4">
                <div className="flex items-baseline justify-between">
                  <p className="text-sm text-muted-foreground">{t('about.os')}</p>
                  <p className="text-sm font-medium text-foreground">Ubuntu Linux</p>
                </div>
                <div className="h-px bg-border/60"></div>
                <div className="flex items-baseline justify-between">
                  <p className="text-sm text-muted-foreground">{t('about.hardware')}</p>
                  <p className="text-sm font-medium text-foreground">Laptop HP G20</p>
                </div>
                <div className="h-px bg-border/60"></div>
                <div className="flex items-baseline justify-between">
                  <p className="text-sm text-muted-foreground">{t('about.primaryTool')}</p>
                  <p className="text-sm font-medium text-foreground">Antigravity</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: <Layout className="w-5 h-5" />, title: t('about.frontend'), skills: ['HTML', 'CSS', 'JS', 'Tailwind', 'React'] },
            { icon: <Database className="w-5 h-5" />, title: t('about.backend'), skills: ['Laravel', 'Python', 'MySQL', 'PostgreSQL'] },
            { icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" /></svg>, title: t('about.mobile'), skills: ['Flutter', 'Dart'] },
            { icon: <Wrench className="w-5 h-5" />, title: t('about.system'), skills: ['Ubuntu Linux', 'Git', 'Antigravity'] },
          ].map((category) => (
            <Card key={category.title} className="border-border/80 bg-card/70 backdrop-blur-md hover:border-foreground/20 transition-all duration-300 rounded-2xl group shadow-lg shadow-black/5">
              <CardContent className="p-5 flex flex-col h-full">
                <div className="mb-3 p-2 rounded-xl bg-secondary/50 w-fit text-muted-foreground group-hover:text-foreground group-hover:scale-105 transition-all duration-300">
                  {category.icon}
                </div>
                <h4 className="font-semibold text-sm mb-3 tracking-tight">{category.title}</h4>
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {category.skills.map(skill => (
                    <span key={skill} className="text-[11px] font-medium text-foreground/80 bg-secondary/60 border border-border/40 px-2.5 py-0.5 rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
