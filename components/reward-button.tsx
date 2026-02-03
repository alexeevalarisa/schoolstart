"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function RewardButton() {
  const [showReward, setShowReward] = useState(false)
  const [confetti, setConfetti] = useState<Array<{ id: number; x: number; color: string; size: number }>>([])

  const handleClick = () => {
    const colors = ["#6366f1", "#22c55e", "#f97316", "#ec4899", "#8b5cf6", "#eab308"]
    const newConfetti = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 200 - 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 8 + 4,
    }))
    setConfetti(newConfetti)
    setShowReward(true)
  }

  return (
    <div className="flex flex-col items-center">
      <AnimatePresence mode="wait">
        {!showReward ? (
          <motion.div
            key="button"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="text-center"
          >
            <p className="text-muted-foreground mb-6">
              Прошёл все задания? Получи награду!
            </p>
            <motion.button
              onClick={handleClick}
              className="px-8 py-4 bg-primary text-primary-foreground rounded-2xl text-xl font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-shadow"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="flex items-center gap-3">
                <span>🎉</span>
                Я готов к школе!
                <span>🎉</span>
              </span>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="reward"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            className="relative flex flex-col items-center"
          >
            {/* Confetti */}
            {confetti.map((piece) => (
              <motion.div
                key={piece.id}
                initial={{ y: 0, x: 0, opacity: 1, rotate: 0 }}
                animate={{
                  y: [0, -200, 400],
                  x: piece.x,
                  opacity: [1, 1, 0],
                  rotate: [0, 360, 720],
                }}
                transition={{ duration: 2.5, ease: "easeOut" }}
                className="absolute top-0 rounded-sm"
                style={{ 
                  backgroundColor: piece.color,
                  width: piece.size,
                  height: piece.size,
                }}
              />
            ))}

            {/* Medal */}
            <motion.div
              className="relative"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="relative w-32 h-40 bg-gradient-to-b from-warning to-warning/80 rounded-full flex flex-col items-center justify-center shadow-xl">
                {/* Ribbon */}
                <div className="absolute -top-4 w-16 h-8 bg-destructive rounded-t-lg" />
                <div className="absolute -top-2 -left-4 w-8 h-12 bg-destructive/80 -rotate-12 rounded-lg" />
                <div className="absolute -top-2 -right-4 w-8 h-12 bg-destructive/80 rotate-12 rounded-lg" />

                <span className="text-4xl mb-1">🏆</span>
                <span className="text-sm font-bold text-warning-foreground text-center px-2">
                  Первоклассник
                </span>
                <div className="flex gap-0.5 mt-1">
                  {[1, 2, 3].map((i) => (
                    <span key={i} className="text-lg">⭐</span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center mt-8"
            >
              <h3 className="text-2xl font-bold text-success">
                Поздравляем!
              </h3>
              <p className="text-muted-foreground mt-2 max-w-sm">
                Ты готов к первому школьному дню! Учителя и одноклассники ждут тебя!
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
