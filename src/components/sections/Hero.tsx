import { useRef } from "react"
import { motion } from "framer-motion"
import { Button } from "../ui/button"
import { SplitText } from "../ui/split-text"
import { Magnetic } from "../ui/magnetic"
import { TypewriterText } from "../ui/typewriter-text"
import fotoProfil from "../animations/Lanyard/foto.jpeg"
import { useLanguage } from "../../hooks/use-language"
import { ArrowUpRight, Mail, Sparkles, Award, Code2, Smartphone, CheckCircle2 } from "lucide-react"

export default function Hero() {
  const constraintsRef = useRef<HTMLDivElement>(null)
  const { t } = useLanguage()

  return (
    <section
      className="relative flex flex-col lg:flex-row items-center justify-between min-h-[92vh] px-4 md:px-12 max-w-6xl mx-auto pt-32 md:pt-28 pb-12 gap-12"
      ref={constraintsRef}
    >
      {/* Background Subtle Ambient Glows */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[250px] md:h-[350px] bg-foreground/5 blur-[140px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[250px] md:w-[450px] h-[200px] md:h-[300px] bg-foreground/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      {/* Left Content Column */}
      <div className="flex-1 flex flex-col items-start justify-center text-left z-10 w-full">

        {/* Availability Badge */}
        <motion.div 
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card/80 border border-border/80 text-xs font-semibold text-foreground shadow-sm backdrop-blur-md mb-6 ring-1 ring-white/10"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>{t('hero.available')}</span>
        </motion.div>

        <div className="w-full relative mb-6">
          <div className="text-lg md:text-xl font-medium mb-2 text-muted-foreground">{t('hero.greeting')}</div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-foreground break-words max-w-2xl">
            <SplitText text="Septiyan Bintang Ramadhan Putra." />
          </h1>

          <motion.div
            className="flex flex-wrap items-center gap-2 mt-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.3 }}
          >
            <span className="text-sm font-medium text-muted-foreground mr-1">
              {t('hero.role')}
            </span>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-secondary/80 text-foreground border border-border/60 shadow-sm">
              Laravel
            </span>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-secondary/80 text-foreground border border-border/60 shadow-sm">
              Flutter
            </span>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-secondary/80 text-foreground border border-border/60 shadow-sm">
              React
            </span>
          </motion.div>
        </div>

        <TypewriterText
          text={t('hero.description')}
          className="text-sm md:text-base text-muted-foreground max-w-xl mb-8 leading-relaxed min-h-[48px]"
          delay={0.1}
        />

        {/* Action Buttons */}
        <motion.div
          className="flex flex-wrap gap-3 w-full mb-10"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <Magnetic>
            <Button size="lg" className="rounded-full h-11 px-6 text-sm font-semibold shadow-lg shadow-foreground/5 hover:shadow-foreground/15 transition-all" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              {t('hero.viewProjects')} <ArrowUpRight className="w-4 h-4 ml-1.5" />
            </Button>
          </Magnetic>
          <Magnetic>
            <Button size="lg" variant="outline" className="rounded-full h-11 px-6 text-sm font-medium border-border/80 hover:bg-secondary/60 backdrop-blur-sm" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              {t('hero.contactMe')}
            </Button>
          </Magnetic>
          <Magnetic>
            <Button size="lg" variant="ghost" className="rounded-full h-11 px-5 text-sm font-medium text-muted-foreground hover:text-foreground" asChild>
              <a href="/CV.pdf" download="CV_Putra.pdf">
                {t('hero.downloadCV')}
              </a>
            </Button>
          </Magnetic>
        </motion.div>

        {/* Hero Stats / Metric Grid (Gives instant luxury & credibility) */}
        <motion.div 
          className="grid grid-cols-3 gap-4 pt-6 border-t border-border/60 w-full max-w-md"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <div>
            <div className="text-xl md:text-2xl font-extrabold tracking-tight text-foreground">15+</div>
            <div className="text-xs text-muted-foreground font-medium mt-0.5">Projects Built</div>
          </div>
          <div>
            <div className="text-xl md:text-2xl font-extrabold tracking-tight text-foreground flex items-center gap-1">
              <span>1st</span>
              <Award className="w-4 h-4 text-amber-500 inline" />
            </div>
            <div className="text-xs text-muted-foreground font-medium mt-0.5">Web Competition</div>
          </div>
          <div>
            <div className="text-xl md:text-2xl font-extrabold tracking-tight text-foreground">100%</div>
            <div className="text-xs text-muted-foreground font-medium mt-0.5">Production Ready</div>
          </div>
        </motion.div>
      </div>

      {/* Right Column: Floating Premium Profile Card with Tech Indicators */}
      <motion.div
        className="w-full lg:w-auto flex justify-center items-center z-10"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="relative group">
          {/* Ambient Glow halo behind card */}
          <div className="absolute -inset-2 bg-gradient-to-r from-foreground/15 via-foreground/5 to-foreground/10 rounded-[32px] blur-2xl opacity-60 group-hover:opacity-100 transition duration-700" />
          
          <div className="relative p-3 bg-card/80 backdrop-blur-xl border border-border/80 rounded-[28px] shadow-2xl shadow-black/40 w-[280px] md:w-[320px] ring-1 ring-white/10">
            
            {/* Top Floating Badge */}
            <div className="absolute -top-3 -right-3 z-20 bg-background border border-border/80 shadow-lg px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 text-foreground">
              <Award className="w-3.5 h-3.5 text-amber-500" />
              <span>1st Place Winner</span>
            </div>

            {/* Profile Image Frame */}
            <div className="relative aspect-square rounded-2xl overflow-hidden mb-3">
              <img
                src={fotoProfil}
                alt="Septiyan Bintang Ramadhan Putra"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 pointer-events-none" />
            </div>

            {/* Profile Info */}
            <div className="px-2 py-1">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-base tracking-tight text-foreground">Septiyan Bintang</div>
                  <div className="text-xs text-muted-foreground font-medium">SMKN 1 Bondowoso · RPL</div>
                </div>
                <div className="p-2 rounded-xl bg-secondary/80 border border-border/40 text-foreground">
                  <Code2 className="w-4 h-4" />
                </div>
              </div>

              {/* Bottom Tech Pills */}
              <div className="grid grid-cols-2 gap-1.5 mt-3 pt-3 border-t border-border/50 text-[11px] font-medium text-muted-foreground">
                <div className="flex items-center gap-1.5 bg-secondary/40 px-2.5 py-1 rounded-lg border border-border/40">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
                  <span className="truncate">Web & API</span>
                </div>
                <div className="flex items-center gap-1.5 bg-secondary/40 px-2.5 py-1 rounded-lg border border-border/40">
                  <Smartphone className="w-3 h-3 text-blue-400 shrink-0" />
                  <span className="truncate">Flutter App</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

    </section>
  )
}
