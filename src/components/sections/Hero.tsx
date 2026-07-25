import { motion } from "framer-motion"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { SplitText } from "../ui/split-text"
import { Magnetic } from "../ui/magnetic"
import { useRef } from "react"
import Lanyard from "../animations/Lanyard/Lanyard"

export default function Hero() {
  const constraintsRef = useRef(null)
  return (
    <section className="relative flex flex-col md:flex-row items-center justify-between min-h-screen px-4 md:px-12 overflow-x-hidden overflow-y-visible pt-28 md:pt-20 pb-12 md:pb-0" ref={constraintsRef}>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-background to-background"></div>
      
      <div className="flex-1 flex flex-col items-start justify-center md:pr-12 text-left z-10 w-full mt-12 md:mt-0">

        
        <div className="w-full relative mb-6">
          <div className="font-mono text-sm md:text-base text-primary/80 mb-2 flex items-center gap-2">
            <span>putra@ubuntu:~$</span>
            <span className="text-muted-foreground">./start-portfolio.sh</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black leading-[1.1] tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-br from-foreground to-foreground/50 break-words max-w-2xl flex items-center flex-wrap">
            <SplitText text="Septiyan Bintang Ramadhan Putra." />
            <motion.span 
              className="inline-block w-[8px] md:w-[12px] lg:w-[16px] h-[28px] md:h-[38px] lg:h-[48px] bg-primary ml-2 mb-1 md:mb-2"
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
            />
          </h1>
          
          <motion.div 
            className="flex flex-wrap items-center gap-4 mt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <div className="text-sm md:text-base lg:text-lg font-medium tracking-normal normal-case text-foreground/80 bg-background/50 backdrop-blur-md px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-border/50 shadow-xl">
              Fullstack Developer
            </div>
            
            <Badge variant="secondary" className="px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm rounded-full border border-primary/20 bg-primary/10 text-primary flex items-center h-[34px] md:h-[42px] shadow-xl">
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Available for work
            </Badge>
          </motion.div>
        </div>
        
        <motion.p 
          className="text-base md:text-lg text-muted-foreground max-w-xl mb-6 md:mb-8 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Crafting robust digital solutions with React, Flutter, and Laravel. I'm ready when you're ready.
        </motion.p>
        
        <motion.div 
          className="flex flex-wrap gap-3 md:gap-4 mt-2 md:mt-4 w-full max-w-[90vw]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Magnetic>
            <Button size="default" className="md:px-8 shadow-[0_0_20px_rgba(37,99,235,0.2)] hover:shadow-[0_0_25px_rgba(37,99,235,0.4)] transition-shadow text-sm md:text-base whitespace-nowrap h-10 md:h-12 rounded-full" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              View Projects
            </Button>
          </Magnetic>
          <Magnetic>
            <Button size="default" variant="outline" className="md:px-8 text-sm md:text-base whitespace-nowrap h-10 md:h-12 rounded-full" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Contact Me
            </Button>
          </Magnetic>
        </motion.div>

        <motion.div
          className="flex gap-3 md:gap-4 mt-6 md:mt-8 pt-4 md:pt-6 w-full max-w-[90vw]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
        >
          <a href="#" className="flex items-center justify-center text-muted-foreground hover:text-primary transition-colors w-10 h-10 md:w-12 md:h-12 bg-secondary/50 backdrop-blur-sm rounded-full hover:bg-primary/10 border border-border/50 shadow-sm hover:shadow-[0_0_15px_rgba(37,99,235,0.2)]">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
          </a>
          <a href="#" className="flex items-center justify-center text-muted-foreground hover:text-primary transition-colors w-10 h-10 md:w-12 md:h-12 bg-secondary/50 backdrop-blur-sm rounded-full hover:bg-primary/10 border border-border/50 shadow-sm hover:shadow-[0_0_15px_rgba(37,99,235,0.2)]">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
          <a href="mailto:putra@example.com" className="flex items-center justify-center text-muted-foreground hover:text-primary transition-colors w-10 h-10 md:w-12 md:h-12 bg-secondary/50 backdrop-blur-sm rounded-full hover:bg-primary/10 border border-border/50 shadow-sm hover:shadow-[0_0_15px_rgba(37,99,235,0.2)]">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          </a>
        </motion.div>
      </div>

      {/* Lanyard Area */}
      <div className="flex-1 w-full h-[400px] md:h-[75vh] flex items-center justify-center relative mt-4 md:mt-0 overflow-visible z-20">
        <Lanyard position={[2, 0, 20]} gravity={[0, -40, 0]} />
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-muted-foreground z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-muted-foreground/50 to-transparent">
          <motion.div 
            className="w-[3px] h-3 bg-primary rounded-full -ml-[1px]"
            animate={{ y: [0, 24, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  )
}
