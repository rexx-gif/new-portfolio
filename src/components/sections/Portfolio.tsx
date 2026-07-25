import { useState, useEffect } from "react"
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
import Projects from "./Projects"
import Experience from "./Experience"
import Credentials from "./Credentials"
import GithubSection from "./GithubSection"
import Contact from "./Contact"
import { Toaster } from "../ui/toaster"
import { motion, useScroll, useSpring } from "framer-motion"

export default function Portfolio() {
  const { theme, setTheme } = useTheme()
  const { language, setLanguage, t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [loading, setLoading] = useState(true)
  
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
    <div className="min-h-screen bg-background selection:bg-primary/30">
      {/* Global Loader */}
      {loading && (
        <TerminalLoader onComplete={() => setLoading(false)} />
      )}

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary transform origin-left z-50"
        style={{ scaleX }}
      />
      <header className={`fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-5xl z-40 transition-all duration-300 rounded-full border ${scrolled ? "bg-background/80 backdrop-blur-md border-border shadow-lg py-2" : "bg-background/40 backdrop-blur-sm border-transparent py-3"}`}>
        <div className="px-6 flex items-center justify-between">
          <div className="relative group cursor-pointer flex-shrink-0 flex items-center">
            <img src="/logo.png" alt="Putra Logo" className="h-8 w-8 rounded-md" />
            <span className="font-bold text-lg tracking-tight ml-2">Putra.</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
          </div>
          
          <nav className="hidden md:flex items-center justify-center flex-1 gap-6 text-sm font-medium text-muted-foreground">
            <a href="#about" className="hover:text-primary hover:bg-primary/10 px-3 py-1.5 rounded-full transition-all">{t('nav.about')}</a>
            <a href="#experience" className="hover:text-primary hover:bg-primary/10 px-3 py-1.5 rounded-full transition-all">{t('nav.experience')}</a>
            <a href="#credentials" className="hover:text-primary hover:bg-primary/10 px-3 py-1.5 rounded-full transition-all">{t('nav.credentials')}</a>
            <a href="#projects" className="hover:text-primary hover:bg-primary/10 px-3 py-1.5 rounded-full transition-all">{t('nav.work')}</a>
            <a href="#contact" className="hover:text-primary hover:bg-primary/10 px-3 py-1.5 rounded-full transition-all">{t('nav.contact')}</a>
          </nav>
          
          <div className="flex items-center gap-1 bg-secondary/50 p-1 rounded-full border border-border/50 flex-shrink-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === 'en' ? 'id' : 'en')}
              className="rounded-full h-8 px-3 font-semibold text-xs transition-colors hover:bg-primary/20 hover:text-primary text-muted-foreground"
              title="Toggle Language"
            >
              {language.toUpperCase()}
            </Button>
            <div className="w-[1px] h-4 bg-border/50 mx-1"></div>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setTheme('light')} 
              className={`rounded-full w-8 h-8 transition-colors ${theme === 'light' ? 'bg-primary text-primary-foreground shadow-sm' : 'hover:bg-primary/20 hover:text-primary text-muted-foreground'}`}
              title="Light Mode"
            >
              <Sun className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setTheme('dark')} 
              className={`rounded-full w-8 h-8 transition-colors ${theme === 'dark' ? 'bg-primary text-primary-foreground shadow-sm' : 'hover:bg-primary/20 hover:text-primary text-muted-foreground'}`}
              title="Dark Mode"
            >
              <Moon className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setTheme('system')} 
              className={`rounded-full w-8 h-8 transition-colors ${theme === 'system' ? 'bg-primary text-primary-foreground shadow-sm' : 'hover:bg-primary/20 hover:text-primary text-muted-foreground'}`}
              title="System Mode"
            >
              <Monitor className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <About />
        <Experience />
        <Credentials />
        <Projects />
        <GithubSection />
        <Contact />
      </main>

      <footer className="py-8 text-center text-sm text-muted-foreground border-t border-border mt-20">
        <p>© {new Date().getFullYear()} Putra. All rights reserved.</p>
      </footer>
      
      <Toaster />

      <Dialog open={showAdminModal} onOpenChange={(open) => {
        setShowAdminModal(open)
        if (!open) {
          setPasscode('')
          setError(false)
        }
      }}>
        <DialogContent className="sm:max-w-md border-border/50 bg-background/95 backdrop-blur-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Lock className="w-5 h-5" /> Secret Admin Access
            </DialogTitle>
            <DialogDescription>
              Enter the passcode to access the dashboard.
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={submitPasscode} className="space-y-4 mt-4">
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
            <Button type="submit" className="w-full">Authenticate</Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
