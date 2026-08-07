import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useProjects } from "../../hooks/use-projects"
import type { Project } from "../../types"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog"
import { ExternalLink, Maximize2, ChevronRight, ChevronLeft, Smartphone, Code2 } from "lucide-react"
import { useLanguage } from "../../hooks/use-language"

export default function Projects() {
  const { projects } = useProjects()
  const { t } = useLanguage()
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length)
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  return (
    <section id="projects" className="py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto min-h-[90vh] flex flex-col justify-center scroll-mt-20">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

        {/* Left Side - Project Stack */}
        <div className="relative w-full lg:w-1/2 h-[400px] md:h-[450px] flex items-center justify-center perspective-[1000px] order-2 lg:order-1">
          <AnimatePresence mode="popLayout">
            {projects.map((project, index) => {
              let relativeIndex = index - currentIndex;
              if (relativeIndex < 0) relativeIndex += projects.length;

              if (relativeIndex > 2) return null;

              const isFront = relativeIndex === 0;

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.8, y: 100 }}
                  animate={{
                    opacity: 1 - (relativeIndex * 0.25),
                    scale: 1 - (relativeIndex * 0.05),
                    y: relativeIndex * 25,
                    rotateX: relativeIndex * 4,
                    zIndex: projects.length - relativeIndex
                  }}
                  exit={{ opacity: 0, scale: 1.05, y: -80 }}
                  transition={{ duration: 0.45, type: "spring", bounce: 0.25 }}
                  className="absolute w-full max-w-md md:max-w-xl aspect-[16/10] rounded-2xl overflow-hidden border border-border/80 bg-card/80 backdrop-blur-md shadow-2xl shadow-black/20 flex flex-col cursor-pointer group origin-bottom ring-1 ring-white/10"
                  onClick={() => {
                    if (isFront) {
                      setSelectedProject(project)
                    } else {
                      setCurrentIndex(index)
                    }
                  }}
                >
                  <div className="relative w-full h-full overflow-hidden bg-muted/40 p-2 flex items-center justify-center">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-contain rounded-xl transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-30 rounded-xl pointer-events-none" />

                    {isFront && (
                      <div className="absolute top-3 right-3 bg-card/80 backdrop-blur-md p-2 rounded-xl opacity-0 group-hover:opacity-100 transition-all shadow-md z-20">
                        <Maximize2 className="w-4 h-4 text-foreground" />
                      </div>
                    )}
                    <div className="absolute bottom-3 left-3 z-20">
                      <span className="text-xs font-medium text-white bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 shadow-sm">
                        {project.tags[0]}
                      </span>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute -bottom-5 flex items-center gap-3 z-50 bg-card/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-border/60 shadow-lg">
            <Button variant="ghost" size="icon" className="rounded-full h-7 w-7 hover:bg-secondary" onClick={handlePrev}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <div className="text-xs font-semibold text-muted-foreground tabular-nums px-1">{currentIndex + 1} / {projects.length}</div>
            <Button variant="ghost" size="icon" className="rounded-full h-7 w-7 hover:bg-secondary" onClick={handleNext}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Right Side - Project Info */}
        <div className="w-full lg:w-1/2 flex flex-col text-center lg:text-left order-1 lg:order-2">
          <div className="mb-6 text-center lg:text-left">
            <p className="text-xs font-semibold text-muted-foreground tracking-wide uppercase mb-3">{t('projects.title')}</p>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-2">Featured Work</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {t('projects.subtitle')}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {projects.map((project, index) => {
              if (index !== currentIndex) return null;
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="bg-card/70 backdrop-blur-md border border-border/80 p-6 rounded-2xl shadow-xl shadow-black/5"
                >
                  <h3 className="text-xl font-bold mb-2 tracking-tight">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5 justify-center lg:justify-start">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[11px] font-medium text-foreground/80 bg-secondary/60 border border-border/40 px-2.5 py-0.5 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>

      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden border-border bg-background rounded-xl max-h-[85vh] flex flex-col">
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col h-full overflow-hidden"
            >
              <div className="relative w-full h-48 md:h-72 bg-muted flex items-center justify-center p-4 shrink-0">
                {selectedProject.videoUrl ? (
                  <video
                    src={selectedProject.videoUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="max-w-full max-h-full object-contain rounded-lg"
                  />
                ) : (
                  <img
                    src={selectedProject.imageUrl}
                    alt={selectedProject.title}
                    className="max-w-full max-h-full object-contain rounded-lg"
                  />
                )}
              </div>

              <div className="p-6 md:p-8 overflow-y-auto flex-1">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold">{selectedProject.title}</DialogTitle>
                  <DialogDescription className="text-sm mt-1">
                    {selectedProject.description}
                  </DialogDescription>
                </DialogHeader>

                {(selectedProject.problem || selectedProject.solution) ? (
                  <div className="my-5 space-y-4">
                    {selectedProject.problem && (
                      <div className="rounded-lg p-4 border border-border bg-secondary/30">
                        <h4 className="font-medium text-sm mb-1.5">
                          {t('projects.problem')}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {selectedProject.problem}
                        </p>
                      </div>
                    )}
                    {selectedProject.solution && (
                      <div className="rounded-lg p-4 border border-border bg-secondary/30">
                        <h4 className="font-medium text-sm mb-1.5">
                          {t('projects.solution')}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {selectedProject.solution}
                        </p>
                      </div>
                    )}
                    {selectedProject.technicalHighlight && (
                      <div className="rounded-lg p-4 border border-border bg-secondary/30">
                        <h4 className="font-medium text-xs text-foreground mb-1.5 uppercase tracking-wider">{t('projects.technicalHighlight')}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {selectedProject.technicalHighlight}
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="my-5">
                    <h4 className="font-semibold mb-2">Overview</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {selectedProject.longDescription || selectedProject.description}
                    </p>
                  </div>
                )}

                <div className="mb-6">
                  <h4 className="font-semibold text-sm mb-3">Technologies</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="px-2.5 py-0.5 text-xs">{tag}</Badge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-5 border-t border-border">
                  {selectedProject.demoUrl && (
                    <Button asChild className="rounded-lg">
                      <a href={selectedProject.demoUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" /> {t('projects.visitProject')}
                      </a>
                    </Button>
                  )}
                  {selectedProject.githubUrl && (
                    <Button variant="outline" asChild className="rounded-lg">
                      <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Code2 className="w-4 h-4 mr-2" /> {t('projects.viewSource')}
                      </a>
                    </Button>
                  )}
                  {selectedProject.downloadUrl && (
                    <Button variant="secondary" asChild className="rounded-lg">
                      <a href={selectedProject.downloadUrl} download>
                        <Smartphone className="w-4 h-4 mr-2" /> {t('projects.downloadApp')}
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
