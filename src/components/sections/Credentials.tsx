import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "../ui/card"
import { Award, ExternalLink } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog"
import { Button } from "../ui/button"
import { useLanguage } from "../../hooks/use-language"

const credentials = [
  {
    id: 1,
    title: "Juara 1 Web Design Competition",
    issuer: "Univ. Muhammadiyah Jember · Innotech",
    date: "2025",
    description: "Achieved 1st place in the Web Design Competition hosted by Universitas Muhammadiyah Jember.",
    imageUrl: "/images/certi/innotech.jpg",
    link: "#"
  },
  {
    id: 2,
    title: "Participant UI/UX Competition",
    issuer: "HIMSI Unair · ISAC",
    date: "2025",
    description: "Participated in the UI/UX Competition held by HIMSI Universitas Airlangga.",
    imageUrl: "/images/certi/isac.jpeg",
    link: "#"
  },
  {
    id: 3,
    title: "Peserta Pelatihan IT (LATIKA)",
    issuer: "Dinas Pendidikan Prov. Jawa Timur",
    date: "2025",
    description: "Participated in IT training held by the Department of Education of East Java.",
    imageUrl: "/images/certi/latika.jpeg",
    link: "#"
  },
  {
    id: 4,
    title: "Best Project Award",
    issuer: "SMKN 1 Bondowoso",
    date: "2025",
    description: "Awarded Best Project at SMKN 1 Bondowoso for outstanding implementation.",
    imageUrl: "/images/certi/best-project.jpeg",
    link: "#"
  },
  {
    id: 5,
    title: "Sertifikat Bahasa Inggris",
    issuer: "TITO ENGLISH COURSE",
    date: "2024",
    description: "English language proficiency certification.",
    imageUrl: "/images/certi/course.jpeg",
    link: "#"
  }
]

export default function Credentials() {
  const [selectedCert, setSelectedCert] = useState<typeof credentials[0] | null>(null)
  const { t } = useLanguage()

  return (
    <section id="credentials" className="py-10 md:py-16 px-4 md:px-8 max-w-5xl mx-auto scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold mb-4">{t('credentials.title')}</h2>
            <p className="text-muted-foreground">{t('credentials.subtitle')}</p>
          </div>
          <Award className="w-12 h-12 text-primary opacity-50 hidden md:block" />
        </div>
        
        <div className="flex gap-6 overflow-x-auto pb-8 pt-4 snap-x snap-mandatory px-4 -mx-4 md:px-0 md:mx-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {credentials.map((cred, index) => (
            <motion.div
              key={cred.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="min-w-[85vw] md:min-w-[350px] max-w-[400px] flex-shrink-0 snap-center"
            >
              <Card 
                onClick={() => setSelectedCert(cred)}
                className="h-full border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all hover:shadow-[0_0_30px_rgba(37,99,235,0.15)] hover:-translate-y-1 group cursor-pointer overflow-hidden relative flex flex-col"
              >
                
                {/* Certificate Image Area */}
                <div className="relative w-full h-40 overflow-hidden border-b border-border/50 bg-muted/30">
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                  <img src={cred.imageUrl} alt={cred.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                
                <CardContent className="p-6 flex flex-col flex-1 relative z-10 pt-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      <Award className="w-6 h-6" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">{cred.title}</h3>
                  <p className="text-primary text-sm font-medium mb-4">{cred.issuer} • {cred.date}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mt-auto">
                    {cred.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <Dialog open={!!selectedCert} onOpenChange={(open) => !open && setSelectedCert(null)}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden border-border/50 bg-background/95 backdrop-blur-xl rounded-3xl shadow-2xl max-h-[85vh] flex flex-col">
          {selectedCert && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
              className="flex flex-col h-full overflow-hidden"
            >
              <div className="relative w-full h-48 md:h-80 bg-black/90 flex items-center justify-center p-4 shrink-0">
                <img 
                  src={selectedCert.imageUrl} 
                  alt={selectedCert.title}
                  className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                />
              </div>
              
              <div className="p-6 md:p-8 overflow-y-auto flex-1">
                <DialogHeader>
                  <DialogTitle className="text-2xl md:text-3xl font-black text-primary">{selectedCert.title}</DialogTitle>
                  <DialogDescription className="text-lg mt-2 font-medium">
                    {selectedCert.issuer} • {selectedCert.date}
                  </DialogDescription>
                </DialogHeader>
                
                <div className="my-6">
                  <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                    {selectedCert.description}
                  </p>
                </div>
                
                <div className="flex pt-6 border-t border-border/50">
                  <Button asChild className="w-full sm:w-auto rounded-full">
                    <a href={selectedCert.link} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" /> {t('credentials.verify')}
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
