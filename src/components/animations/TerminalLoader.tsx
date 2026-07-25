import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function TerminalLoader({ onComplete }: { onComplete: () => void }) {
  const [lines, setLines] = useState<string[]>([])
  const [isFinished, setIsFinished] = useState(false)

  const bootSequence = [
    { text: "Loading Linux linux-5.15.0-generic...", delay: 100 },
    { text: "Loading initial ramdisk...", delay: 200 },
    { text: "Mounting root file system...", delay: 350 },
    { text: "[ OK ] Reached target Local File Systems.", delay: 500 },
    { text: "[ OK ] Started Network Manager.", delay: 650 },
    { text: "[ OK ] Started Secure Shell server.", delay: 800 },
    { text: "Starting Portfolio Service...", delay: 1000 },
    { text: "putra@ubuntu:~$ enter password:", delay: 1300 },
    { text: "********", delay: 1800, isPassword: true },
    { text: "Access granted. Welcome to Putra OS.", delay: 2400 }
  ]

  useEffect(() => {
    let timeouts: ReturnType<typeof setTimeout>[] = []
    let completedCount = 0

    bootSequence.forEach((item) => {
      const timeout = setTimeout(() => {
        if (item.isPassword) {
          setLines((prev) => {
            const newLines = [...prev]
            newLines[newLines.length - 1] += ` ${item.text}`
            return newLines
          })
        } else {
          setLines((prev) => [...prev, item.text])
        }
        
        completedCount++
        if (completedCount === bootSequence.length) {
          setTimeout(() => {
            setIsFinished(true)
            setTimeout(onComplete, 500)
          }, 1000)
        }
      }, item.delay)
      timeouts.push(timeout)
    })

    return () => timeouts.forEach(clearTimeout)
  }, [onComplete])

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0C0C0C]"
          exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <div className="w-full max-w-2xl p-6 rounded-lg font-mono text-sm md:text-base text-green-500 text-left h-[300px] overflow-hidden relative">
            <div className="flex gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            
            <div className="flex flex-col gap-1">
              {lines.map((line, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex"
                >
                  <span className={line.includes("error") ? "text-red-500" : ""}>
                    {line}
                  </span>
                </motion.div>
              ))}
              
              <motion.div 
                className="w-2 h-5 bg-green-500 inline-block mt-1"
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
