import { motion } from "framer-motion"
import { Card, CardContent } from "../ui/card"
import { Compass, PenTool, Code2, Rocket } from "lucide-react"
import { useLanguage } from "../../hooks/use-language"

const processSteps = [
  {
    step: "01",
    icon: Compass,
    title: "Discovery & Architecture",
    description: "Analyzing project goals, defining database schemas, mapping user journeys, and selecting the optimal technology stack."
  },
  {
    step: "02",
    icon: PenTool,
    title: "UI/UX & Interactive Design",
    description: "Creating wireframes, visual design tokens, and smooth micro-interactions for intuitive user navigation."
  },
  {
    step: "03",
    icon: Code2,
    title: "Production Engineering",
    description: "Developing clean, modular code with robust state management, API endpoints, and comprehensive unit checks."
  },
  {
    step: "04",
    icon: Rocket,
    title: "QA & Deployment",
    description: "Conducting performance audits, cross-browser/device testing, security hardening, and live server deployment."
  }
]

export default function Process() {
  const { t } = useLanguage()

  return (
    <section id="process" className="py-16 md:py-24 px-4 md:px-8 max-w-5xl mx-auto scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-12 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/60 border border-border/40 text-xs font-semibold text-muted-foreground mb-3">
            <span>Workflow</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight mb-2">{t('process.title')}</h2>
          <p className="text-muted-foreground text-sm max-w-xl">{t('process.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {processSteps.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <Card className="h-full border-border/80 bg-card/70 backdrop-blur-md hover:border-foreground/20 transition-all duration-300 rounded-2xl p-5 flex flex-col justify-between group shadow-lg shadow-black/5">
                  <CardContent className="p-0 flex flex-col h-full justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono text-2xl font-extrabold text-foreground/20 group-hover:text-foreground/40 transition-colors">
                          {item.step}
                        </span>
                        <div className="p-2.5 rounded-xl bg-secondary/60 text-muted-foreground group-hover:text-foreground transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>

                      <h3 className="font-bold text-base mb-2 tracking-tight text-foreground">{item.title}</h3>
                      <p className="text-muted-foreground text-xs leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
