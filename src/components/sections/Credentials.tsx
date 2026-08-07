import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "../ui/card"
import { ExternalLink } from "lucide-react"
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
    <section id="credentials" className="py-16 md:py-24 px-4 md:px-8 max-w-5xl mx-auto scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-2">{t('credentials.title')}</h2>
          <p className="text-muted-foreground text-sm">{t('credentials.subtitle')}</p>
        </div>
        
        <div className="flex gap-4 overflow-x-auto pb-6 pt-2 snap-x snap-mandatory px-2 -mx-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {credentials.map((cred, index) => (
            <motion.div
              key={cred.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="min-w-[80vw] md:min-w-[320px] max-w-[360px] flex-shrink-0 snap-center"
            >
              <Card 
                onClick={() => setSelectedCert(cred)}
                className="h-full border-border/80 bg-card/70 backdrop-blur-md hover:border-foreground/20 transition-all duration-300 group cursor-pointer overflow-hidden flex flex-col rounded-2xl shadow-lg shadow-black/5"
              >
                {/* Certificate Image */}
                <div className="relative w-full h-40 overflow-hidden border-b border-border/60 bg-muted/20">
                  <img src={cred.imageUrl} alt={cred.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                
                <CardContent className="p-5 flex flex-col flex-1 pt-5">
                  <h3 className="font-semibold text-sm mb-1 group-hover:text-foreground transition-colors duration-300 tracking-tight">{cred.title}</h3>
                  <p className="text-xs text-muted-foreground mb-3">{cred.issuer}, {cred.date}</p>
                  <p className="text-muted-foreground text-xs leading-relaxed mt-auto">
                    {cred.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <Dialog open={!!selectedCert} onOpenChange={(open) => !open && setSelectedCert(null)}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden border-border bg-background rounded-xl max-h-[85vh] flex flex-col">
          {selectedCert && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col h-full overflow-hidden"
            >
              <div className="relative w-full h-48 md:h-80 bg-muted flex items-center justify-center p-4 shrink-0">
                <img 
                  src={selectedCert.imageUrl} 
                  alt={selectedCert.title}
                  className="max-w-full max-h-full object-contain rounded-lg"
                />
              </div>
              
              <div className="p-6 md:p-8 overflow-y-auto flex-1">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold">{selectedCert.title}</DialogTitle>
                  <DialogDescription className="text-sm mt-1 text-muted-foreground">
                    {selectedCert.issuer}, {selectedCert.date}
                  </DialogDescription>
                </DialogHeader>
                
                <div className="my-5">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {selectedCert.description}
                  </p>
                </div>
                
                <div className="flex pt-5 border-t border-border">
                  <Button asChild variant="outline" className="w-full sm:w-auto rounded-lg">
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
