import { motion } from "framer-motion"
import { Badge } from "../ui/badge"
import { Rocket, GraduationCap, Star } from "lucide-react"
import { useLanguage } from "../../hooks/use-language"

const experiences = [
  {
    id: 1,
    title: "Rekayasa Perangkat Lunak",
    company: "SMKN 1 Bondowoso",
    date: "2024 - Sekarang",
    description: "Menempuh pendidikan kejuruan jurusan Rekayasa Perangkat Lunak (RPL).",
    tags: ["RPL", "SMK"],
    icon: <Rocket className="w-4 h-4" />
  },
  {
    id: 2,
    title: "Sekolah Menengah Pertama",
    company: "SMPN 2 Bondowoso",
    date: "2021 - 2024",
    description: "Menempuh pendidikan sekolah menengah pertama.",
    tags: ["SMP"],
    icon: <GraduationCap className="w-4 h-4" />
  },
  {
    id: 3,
    title: "Sekolah Dasar",
    company: "SDN Badean 1",
    date: "2015 - 2021",
    description: "Menempuh pendidikan sekolah dasar.",
    tags: ["SD"],
    icon: <Star className="w-4 h-4" />
  }
]

export default function Experience() {
  const { t } = useLanguage()
  return (
    <section id="experience" className="py-16 md:py-24 px-4 md:px-8 w-full max-w-5xl mx-auto overflow-hidden">
      <div className="mb-12">
        <h2 className="text-3xl font-bold tracking-tight mb-2">{t('experience.title')}</h2>
        <p className="text-muted-foreground text-sm">{t('experience.subtitle')}</p>
      </div>

      <div className="relative w-full max-w-4xl mx-auto">
        {/* Clean timeline line */}
        <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />

        <div className="space-y-12 md:space-y-20">
          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={exp.id} className="relative flex flex-col md:flex-row items-center justify-between w-full group">

                {/* Desktop Left Side Content */}
                <motion.div
                  className={`hidden md:block w-5/12 ${isEven ? 'text-right pr-10' : 'order-last text-left pl-10'}`}
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ amount: 0.2, margin: "-50px" }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <div className="bg-card/70 backdrop-blur-md border border-border/80 p-6 rounded-2xl group-hover:border-foreground/20 transition-all duration-300 shadow-lg shadow-black/5">
                    <span className="text-xs font-medium text-muted-foreground bg-secondary/60 px-2.5 py-0.5 rounded-full border border-border/40 inline-block mb-3">{exp.date}</span>
                    <h3 className="text-lg font-semibold mb-0.5 tracking-tight">{exp.title}</h3>
                    <h4 className="text-muted-foreground text-sm font-medium mb-3">{exp.company}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {exp.description}
                    </p>
                    <div className={`flex flex-wrap gap-1.5 ${isEven ? 'justify-end' : 'justify-start'}`}>
                      {exp.tags.map(tag => (
                        <span key={tag} className="text-[11px] font-medium text-foreground/80 bg-secondary/60 border border-border/40 px-2.5 py-0.5 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Central dot indicator */}
                <motion.div
                  className="absolute left-[20px] md:left-1/2 w-9 h-9 bg-card border-2 border-border/80 rounded-full flex items-center justify-center text-foreground z-10 -translate-x-1/2 group-hover:border-foreground/40 group-hover:scale-110 shadow-md transition-all duration-300"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ amount: 0.2, margin: "-50px" }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  {exp.icon}
                </motion.div>

                {/* Mobile Content */}
                <motion.div
                  className="w-full pl-[56px] md:hidden"
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ amount: 0.2, margin: "-50px" }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="bg-card/70 backdrop-blur-md border border-border/80 p-5 rounded-2xl group-hover:border-foreground/20 transition-all duration-300 shadow-lg shadow-black/5">
                    <span className="text-xs font-medium text-muted-foreground bg-secondary/60 px-2.5 py-0.5 rounded-full border border-border/40 inline-block mb-2">{exp.date}</span>
                    <h3 className="text-base font-semibold mb-0.5 tracking-tight">{exp.title}</h3>
                    <h4 className="text-muted-foreground text-sm font-medium mb-2">{exp.company}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.map(tag => (
                        <span key={tag} className="text-[11px] font-medium text-foreground/80 bg-secondary/60 border border-border/40 px-2.5 py-0.5 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Empty Spacer for Desktop Layout */}
                <div className="hidden md:block w-5/12"></div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
