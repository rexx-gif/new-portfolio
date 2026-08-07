import { useState, useEffect, useCallback } from "react"
import { Moon, Sun, Lock, Monitor } from "lucide-react"
import { useTheme } from "../../hooks/use-theme"
import { useLanguage } from "../../hooks/use-language"
import { useAdminShortcut } from "../../hooks/use-admin"
import { Button } from "../ui/button"
import { Input } from "../ui/forms"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog"
import TerminalLoader from "../animations/TerminalLoader"
import Hero from "./Hero"
import About from "./About"
import Services from "./Services"
import Projects from "./Projects"
import Experience from "./Experience"
import Credentials from "./Credentials"
import Process from "./Process"
import Contact from "./Contact"
import { Toaster } from "../ui/toaster"
import { motion, useScroll, useSpring } from "framer-motion"

export default function Portfolio() {
  const { theme, setTheme } = useTheme()
  const { language, setLanguage, t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [loading, setLoading] = useState(true)

  const handleLoaderComplete = useCallback(() => {
    setLoading(false)
  }, [])

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  const { showAdminModal, setShowAdminModal, handlePasscode } = useAdminShortcut()
  const [passcode, setPasscode] = useState('')
  const [error, setError] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const submitPasscode = (e: React.FormEvent) => {
    e.preventDefault()
    if (!handlePasscode(passcode)) {
      setError(true)
    }
  }

  return (
    <div className="min-h-screen bg-background selection:bg-foreground/10">
      {/* Global Loader */}
      {loading && (
        <TerminalLoader onComplete={handleLoaderComplete} />
      )}

      {/* Scroll Progress Bar — very thin */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-foreground/20 transform origin-left z-50"
        style={{ scaleX }}
      />

      {/* Floating Glass Dock Header */}
      <header className="fixed top-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-4xl transition-all duration-300">
        <div className="rounded-full border border-border/80 bg-card/75 backdrop-blur-xl shadow-2xl shadow-black/15 px-4 md:px-5 h-13 flex items-center justify-between ring-1 ring-white/10">
          <div className="flex items-center gap-2 cursor-pointer group">
            <img src="/logo.png" alt="Putra Logo" className="h-6 w-6 rounded-full ring-1 ring-border group-hover:scale-105 transition-transform" />
            <span className="font-semibold text-sm tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">Putra.</span>
          </div>

          <nav className="hidden md:flex items-center gap-0.5 text-xs font-medium text-muted-foreground bg-secondary/40 p-1 rounded-full border border-border/40">
            <a href="#about" className="hover:text-foreground hover:bg-background/80 px-2.5 py-1 rounded-full transition-all">{t('nav.about')}</a>
            <a href="#services" className="hover:text-foreground hover:bg-background/80 px-2.5 py-1 rounded-full transition-all">{t('nav.services')}</a>
            <a href="#projects" className="hover:text-foreground hover:bg-background/80 px-2.5 py-1 rounded-full transition-all">{t('nav.work')}</a>
            <a href="#experience" className="hover:text-foreground hover:bg-background/80 px-2.5 py-1 rounded-full transition-all">{t('nav.experience')}</a>
            <a href="#credentials" className="hover:text-foreground hover:bg-background/80 px-2.5 py-1 rounded-full transition-all">{t('nav.credentials')}</a>
            <a href="#process" className="hover:text-foreground hover:bg-background/80 px-2.5 py-1 rounded-full transition-all">{t('nav.process')}</a>
            <a href="#contact" className="hover:text-foreground hover:bg-background/80 px-2.5 py-1 rounded-full transition-all">{t('nav.contact')}</a>
          </nav>

          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === 'en' ? 'id' : 'en')}
              className="rounded-full h-7 px-2.5 text-[11px] font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary/60"
            >
              {language.toUpperCase()}
            </Button>

            <div className="h-4 w-px bg-border/60 mx-0.5" />

            {/* 3 Explicit Theme Options (Light, Dark, System) */}
            <div className="flex items-center bg-secondary/50 p-0.5 rounded-full border border-border/40">
              <button
                onClick={() => setTheme('light')}
                className={`p-1.5 rounded-full transition-all ${theme === 'light' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                title="Light Theme"
              >
                <Sun className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`p-1.5 rounded-full transition-all ${theme === 'dark' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                title="Dark Theme"
              >
                <Moon className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => setTheme('system')}
                className={`p-1.5 rounded-full transition-all ${theme === 'system' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                title="System Theme"
              >
                <Monitor className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Experience />
        <Credentials />
        <Process />
        <Contact />
      </main>

      <footer className="py-10 text-center border-t border-border">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Septiyan Bintang Ramadhan Putra. Built with React & Tailwind CSS.
          </p>
        </div>
      </footer>

      <Toaster />

      <Dialog open={showAdminModal} onOpenChange={(open) => {
        setShowAdminModal(open)
        if (!open) {
          setPasscode('')
          setError(false)
        }
      }}>
        <DialogContent className="sm:max-w-md border-border bg-background">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-lg">
              <Lock className="w-4 h-4" /> Admin Access
            </DialogTitle>
            <DialogDescription className="text-sm">
              Enter the passcode to access the dashboard.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={submitPasscode} className="space-y-4 mt-3">
            <div className="space-y-2">
              <Input
                type="password"
                placeholder="Enter passcode..."
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value)
                  setError(false)
                }}
                className={error ? "border-destructive focus-visible:ring-destructive" : ""}
                autoFocus
              />
              {error && <p className="text-xs text-destructive">Incorrect passcode. Hint: 1234</p>}
            </div>
            <Button type="submit" className="w-full rounded-lg">Authenticate</Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
