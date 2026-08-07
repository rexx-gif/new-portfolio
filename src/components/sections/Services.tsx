import { motion } from "framer-motion"
import { Card, CardContent } from "../ui/card"
import { Code, Smartphone, Layout, Server, Sparkles, CheckCircle2 } from "lucide-react"
import { useLanguage } from "../../hooks/use-language"

const servicesData = [
  {
    id: "web",
    icon: Code,
    title: "Fullstack Web Development",
    description: "Building responsive, fast, and scalable web applications using Laravel, React, and modern CSS architectures.",
    highlights: ["Laravel & Inertia.js", "React & TypeScript", "RESTful API Integration", "Responsive & Accessible UI"],
    badge: "Primary Core"
  },
  {
    id: "mobile",
    icon: Smartphone,
    title: "Cross-Platform Mobile Apps",
    description: "Crafting native-like mobile experiences for Android and iOS using Flutter & Dart with clean state management.",
    highlights: ["Flutter & Dart UI", "Provider / BLoC State", "Local SQLite & Offline Sync", "Pixel-Perfect Layouts"],
    badge: "Specialty"
  },
  {
    id: "uiux",
    icon: Layout,
    title: "UI/UX & Interactive Design",
    description: "Translating wireframes into polished, micro-animated user interfaces with focus on usability and aesthetic visual flow.",
    highlights: ["Figma & Design Systems", "Micro-Animations & Motion", "Dark Mode & Color Tokens", "User Centric Layouts"],
    badge: "Creative"
  },
  {
    id: "backend",
    icon: Server,
    title: "Backend & Database Engineering",
    description: "Structuring secure databases, authentication flows, and high-performance server logic for business applications.",
    highlights: ["MySQL & PostgreSQL", "Authentication & Security", "Linux Server Environment", "Git Ops & CI/CD Pipelines"],
    badge: "Architecture"
  }
]

export default function Services() {
  const { t } = useLanguage()

  return (
    <section id="services" className="py-16 md:py-24 px-4 md:px-8 max-w-5xl mx-auto scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="mb-12 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/60 border border-border/40 text-xs font-semibold text-muted-foreground mb-3">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Capabilities</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight mb-2">{t('services.title')}</h2>
            <p className="text-muted-foreground text-sm max-w-xl">{t('services.subtitle')}</p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {servicesData.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <Card className="h-full border-border/80 bg-card/70 backdrop-blur-md hover:border-foreground/20 transition-all duration-300 rounded-2xl group shadow-lg shadow-black/5 flex flex-col justify-between overflow-hidden relative">
                  {/* Subtle Top Border Highlight */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  <CardContent className="p-6 flex flex-col h-full justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-2xl bg-secondary/70 border border-border/60 text-foreground group-hover:scale-105 group-hover:bg-foreground group-hover:text-background transition-all duration-300 shadow-sm">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-semibold text-muted-foreground bg-secondary/40 px-3 py-1 rounded-full border border-border/40">
                          {service.badge}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold tracking-tight mb-2 text-foreground group-hover:text-foreground/90">{service.title}</h3>
                      <p className="text-muted-foreground text-xs leading-relaxed mb-6">
                        {service.description}
                      </p>
                    </div>

                    {/* Key Feature List */}
                    <div className="pt-4 border-t border-border/40 grid grid-cols-2 gap-2 mt-auto">
                      {service.highlights.map(item => (
                        <div key={item} className="flex items-center gap-1.5 text-xs text-foreground/80 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span className="truncate">{item}</span>
                        </div>
                      ))}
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
