import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function TerminalLoader({ onComplete }: { onComplete: () => void }) {
  const [isFinished, setIsFinished] = useState(false)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFinished(true)
      setTimeout(() => {
        onCompleteRef.current()
      }, 300)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  if (isFinished) return null

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="text-sm font-medium text-foreground"
          >
            Putra.
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
