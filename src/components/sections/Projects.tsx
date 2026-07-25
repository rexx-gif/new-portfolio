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
    <section id="projects" className="py-12 md:py-20 px-4 md:px-8 max-w-7xl mx-auto min-h-[90vh] flex flex-col justify-center scroll-mt-20">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* Left Side - Project Stack */}
        <div className="relative w-full lg:w-1/2 h-[400px] md:h-[450px] flex items-center justify-center perspective-[1000px] order-2 lg:order-1">
        <AnimatePresence mode="popLayout">
          {projects.map((project, index) => {
            // Calculate relative index for stack
            let relativeIndex = index - currentIndex;
            if (relativeIndex < 0) relativeIndex += projects.length;
            
            // Only show top 3 cards
            if (relativeIndex > 2) return null;

            const isFront = relativeIndex === 0;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.8, y: 100 }}
                animate={{ 
                  opacity: 1 - (relativeIndex * 0.2), 
                  scale: 1 - (relativeIndex * 0.05),
                  y: relativeIndex * 30,
                  rotateX: relativeIndex * 5,
                  zIndex: projects.length - relativeIndex
                }}
                exit={{ opacity: 0, scale: 1.1, y: -100 }}
                transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
                className={`absolute w-full max-w-md md:max-w-xl rounded-3xl overflow-hidden border border-border/50 bg-card shadow-[0_20px_50px_rgba(0,0,0,0.4)] flex flex-col h-[350px] md:h-[400px] cursor-pointer group origin-bottom`}
                onClick={() => {
                  if (isFront) {
                    setSelectedProject(project)
                  } else {
                    setCurrentIndex(index)
                  }
                }}
              >
                {/* Image Area */}
                <div className="relative h-[180px] md:h-[200px] w-full overflow-hidden bg-muted/20">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url(${project.imageUrl})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-90"></div>
                  
                  {isFront && (
                    <div className="absolute top-4 right-4 bg-background/50 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-20">
                      <Maximize2 className="w-5 h-5 text-primary" />
                    </div>
                  )}
                </div>
                
                {/* Content Area */}
                <div className="p-6 md:p-8 flex flex-col flex-1 relative z-10 bg-background/80 backdrop-blur-xl">
                  <h3 className={`text-2xl font-bold mb-2 transition-colors ${isFront ? 'group-hover:text-primary' : ''}`}>{project.title}</h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 mb-4 flex-1">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.slice(0, 3).map(tag => (
                      <Badge key={tag} variant="secondary" className="bg-secondary/50">{tag}</Badge>
                    ))}
                    {project.tags.length > 3 && (
                      <Badge variant="outline">+{project.tags.length - 3}</Badge>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
        
        {/* Navigation Controls */}
        <div className="absolute -bottom-6 flex items-center gap-4 z-50">
          <Button variant="outline" size="icon" className="rounded-full shadow-lg bg-background/50 backdrop-blur-md" onClick={handlePrev}>
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div className="text-sm font-mono text-muted-foreground">{currentIndex + 1} / {projects.length}</div>
          <Button variant="outline" size="icon" className="rounded-full shadow-lg bg-background/50 backdrop-blur-md" onClick={handleNext}>
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
        </div>
        
        {/* Right Side - Project Info (Desktop) / Top Info (Mobile) */}
        <div className="w-full lg:w-1/2 flex flex-col text-center lg:text-left order-1 lg:order-2">
          <div className="mb-16 text-center lg:text-left">
            <h2 className="text-4xl lg:text-5xl font-black mb-6 tracking-tight">{t('projects.title')}</h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              {t('projects.subtitle')}
            </p>
          </div>
          
          <AnimatePresence mode="wait">
            {projects.map((project, index) => {
              if (index !== currentIndex) return null;
              return (
                <motion.div 
                  key={project.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-card/30 border border-border/50 p-6 rounded-2xl backdrop-blur-sm"
                >
                  <h3 className="text-2xl font-bold mb-3 text-primary">{project.title}</h3>
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                    {project.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="bg-background">{tag}</Badge>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>

      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden border-border/50 bg-background/95 backdrop-blur-xl rounded-3xl shadow-2xl max-h-[85vh] flex flex-col">
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
              className="flex flex-col h-full overflow-hidden"
            >
              {/* Better Image/Video Handling */}
              <div className="relative w-full h-48 md:h-72 bg-black/90 flex items-center justify-center p-4 shrink-0">
                {selectedProject.videoUrl ? (
                  <video 
                    src={selectedProject.videoUrl} 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                  />
                ) : (
                  <img 
                    src={selectedProject.imageUrl} 
                    alt={selectedProject.title}
                    className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                  />
                )}
              </div>
              
              <div className="p-6 md:p-8 overflow-y-auto flex-1">
                <DialogHeader>
                  <DialogTitle className="text-3xl font-black">{selectedProject.title}</DialogTitle>
                  <DialogDescription className="text-lg mt-2 font-medium">
                    {selectedProject.description}
                  </DialogDescription>
                </DialogHeader>
                
                {(selectedProject.problem || selectedProject.solution) ? (
                  <div className="my-6 space-y-6">
                    {selectedProject.problem && (
                      <div className="bg-destructive/5 rounded-xl p-4 border border-destructive/10">
                        <h4 className="font-semibold mb-2 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-destructive"></span>
                          {t('projects.problem')}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {selectedProject.problem}
                        </p>
                      </div>
                    )}
                    {selectedProject.solution && (
                      <div className="bg-background/50 rounded-xl p-4 border border-border/50">
                        <h4 className="font-semibold mb-2 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                          {t('projects.solution')}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {selectedProject.solution}
                        </p>
                      </div>
                    )}
                    {selectedProject.technicalHighlight && (
                      <div className="bg-primary/5 rounded-xl p-4 border border-primary/10">
                        <h4 className="font-semibold text-primary mb-2 text-sm uppercase tracking-wider">{t('projects.technicalHighlight')}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {selectedProject.technicalHighlight}
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="my-6">
                    <h4 className="font-bold text-xl mb-3 text-primary">Overview & Architecture</h4>
                    <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                      {selectedProject.longDescription || selectedProject.description}
                    </p>
                  </div>
                )}
                
                <div className="mb-8">
                  <h4 className="font-bold text-xl mb-3 text-primary">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="px-3 py-1 text-sm">{tag}</Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-border/50">
                  {selectedProject.demoUrl && (
                    <Button asChild className="flex-1 md:flex-none min-w-[140px] rounded-full">
                      <a href={selectedProject.demoUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" /> {t('projects.visitProject')}
                      </a>
                    </Button>
                  )}
                  {selectedProject.githubUrl && (
                    <Button variant="outline" asChild className="flex-1 md:flex-none min-w-[140px] rounded-full">
                      <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Code2 className="w-4 h-4 mr-2" /> {t('projects.viewSource')}
                      </a>
                    </Button>
                  )}
                  {selectedProject.downloadUrl && (
                    <Button variant="secondary" asChild className="flex-1 md:flex-none min-w-[140px] rounded-full bg-green-500/10 text-green-500 hover:bg-green-500/20 border border-green-500/20">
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
