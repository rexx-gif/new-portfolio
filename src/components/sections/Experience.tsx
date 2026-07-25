import { motion } from "framer-motion"
import { Badge } from "../ui/badge"
import { Rocket, GraduationCap, Star } from "lucide-react"

const experiences = [
  {
    id: 1,
    title: "Software Engineering (RPL)",
    company: "SMKN 1 Bondowoso",
    date: "2023 - Present",
    description: "Deepening my skills in fullstack development. Currently undertaking an internship where I build real-world applications. Focusing on scalable architecture, clean code, and working as a team to deliver production-ready software.",
    tags: ["Laravel", "Flutter", "React", "MySQL"],
    icon: <Rocket className="w-6 h-6" />
  },
  {
    id: 2,
    title: "Middle School Journey",
    company: "SMP",
    date: "2020 - 2023",
    description: "During my middle school years, I started exploring basic computer logic and familiarizing myself with how digital systems work. This curiosity laid the foundation for my future in software engineering.",
    tags: ["Curiosity", "Basic Logic", "Computer Literacy"],
    icon: <GraduationCap className="w-6 h-6" />
  },
  {
    id: 3,
    title: "Early School Years",
    company: "SD",
    date: "2014 - 2020",
    description: "My first introduction to computers. Spending time playing around with basic software and discovering a natural interest in technology that would eventually become my passion.",
    tags: ["Exploration", "Early Interest"],
    icon: <Star className="w-6 h-6" />
  }
]

export default function Experience() {
  return (
    <section id="experience" className="py-12 md:py-20 px-4 md:px-8 w-full max-w-5xl mx-auto overflow-hidden">
      <div className="mb-16 text-center">
        <h2 className="text-4xl font-black mb-4 tracking-tight">Experience & Education</h2>
        <p className="text-muted-foreground text-lg">My journey in software development.</p>
      </div>

      <div className="relative w-full max-w-4xl mx-auto">
        {/* Central Glowing Line */}
        <div className="absolute left-[40px] md:left-1/2 top-0 bottom-0 w-[2px] bg-border -translate-x-1/2">
          <motion.div 
            className="absolute top-0 left-0 w-full bg-gradient-to-b from-primary via-primary to-transparent shadow-[0_0_15px_rgba(37,99,235,0.8)]"
            initial={{ height: "0%" }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        </div>

        <div className="space-y-16 md:space-y-24">
          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={exp.id} className="relative flex flex-col md:flex-row items-center justify-between w-full group">
                
                {/* Desktop Left Side Content */}
                <motion.div 
                  className={`hidden md:block w-5/12 ${isEven ? 'text-right pr-12' : 'order-last text-left pl-12'}`}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                >
                  <div className="bg-card/50 backdrop-blur-md border border-border/50 p-6 rounded-2xl shadow-xl group-hover:border-primary/50 transition-colors">
                    <span className="text-sm font-medium text-primary mb-2 block">{exp.date}</span>
                    <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                    <h4 className="text-muted-foreground font-medium mb-3">{exp.company}</h4>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                      {exp.description}
                    </p>
                    <div className={`flex flex-wrap gap-2 ${isEven ? 'justify-end' : 'justify-start'}`}>
                      {exp.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="bg-secondary/50">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Central Icon */}
                <motion.div 
                  className="absolute left-[40px] md:left-1/2 w-14 h-14 bg-background border-4 border-primary rounded-full flex items-center justify-center text-primary z-10 -translate-x-1/2 shadow-[0_0_20px_rgba(37,99,235,0.4)] group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                  {exp.icon}
                </motion.div>

                {/* Mobile Content (always right side of the icon) */}
                <motion.div 
                  className="w-full pl-[90px] md:hidden"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="bg-card/50 backdrop-blur-md border border-border/50 p-5 rounded-2xl shadow-xl group-hover:border-primary/50 transition-colors">
                    <span className="text-sm font-medium text-primary mb-2 block">{exp.date}</span>
                    <h3 className="text-lg font-bold mb-1">{exp.title}</h3>
                    <h4 className="text-muted-foreground font-medium mb-3 text-sm">{exp.company}</h4>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="text-[10px] py-0">
                          {tag}
                        </Badge>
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
