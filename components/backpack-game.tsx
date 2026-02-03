"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface Item {
  id: string
  name: string
  emoji: string
  correct: boolean
}

const items: Item[] = [
  { id: "book", name: "Книга", emoji: "📚", correct: true },
  { id: "apple", name: "Яблоко", emoji: "🍎", correct: true },
  { id: "pen", name: "Ручка", emoji: "✏️", correct: true },
  { id: "notebook", name: "Тетрадь", emoji: "📓", correct: true },
  { id: "ruler", name: "Линейка", emoji: "📏", correct: true },
  { id: "car", name: "Машинка", emoji: "🚗", correct: false },
  { id: "pillow", name: "Подушка", emoji: "🛏️", correct: false },
  { id: "cat", name: "Котик", emoji: "🐱", correct: false },
  { id: "icecream", name: "Мороженое", emoji: "🍦", correct: false },
]

export function BackpackGame() {
  const [availableItems, setAvailableItems] = useState(items)
  const [bagItems, setBagItems] = useState<Item[]>([])
  const [showStar, setShowStar] = useState(false)
  const [bounceItem, setBounceItem] = useState<string | null>(null)
  const [wrongFeedback, setWrongFeedback] = useState<string | null>(null)

  const correctCount = items.filter((i) => i.correct).length
  const progress = (bagItems.length / correctCount) * 100

  const handleClick = (item: Item) => {
    if (item.correct) {
      setAvailableItems((prev) => prev.filter((i) => i.id !== item.id))
      setBagItems((prev) => [...prev, item])
      setShowStar(true)
      setTimeout(() => setShowStar(false), 1000)
    } else {
      setBounceItem(item.id)
      setWrongFeedback(item.name)
      setTimeout(() => {
        setBounceItem(null)
        setWrongFeedback(null)
      }, 1500)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Собери портфель
          </h2>
          <p className="text-muted-foreground mt-1">
            Нажми на предметы, которые нужны в школе
          </p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 bg-muted rounded-xl">
          <span className="text-2xl">🎒</span>
          <div className="text-sm">
            <span className="font-semibold text-foreground">{bagItems.length}</span>
            <span className="text-muted-foreground"> / {correctCount}</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-primary rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Items Grid */}
        <div>
          <div className="grid grid-cols-3 gap-3">
            <AnimatePresence>
              {availableItems.map((item) => (
                <motion.button
                  key={item.id}
                  layout
                  initial={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  onClick={() => handleClick(item)}
                  animate={
                    bounceItem === item.id
                      ? { x: [0, -8, 8, -8, 8, 0] }
                      : {}
                  }
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={cn(
                    "aspect-square flex flex-col items-center justify-center gap-2 rounded-2xl border-2 transition-colors",
                    "bg-card hover:bg-muted/50 border-border hover:border-primary/50"
                  )}
                >
                  <span className="text-3xl md:text-4xl">{item.emoji}</span>
                  <span className="text-xs font-medium text-muted-foreground">{item.name}</span>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>

          {/* Wrong Feedback */}
          <AnimatePresence>
            {wrongFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-4 p-3 bg-destructive/10 text-destructive rounded-xl text-center text-sm font-medium"
              >
                {wrongFeedback} не нужен в портфеле
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Backpack Zone */}
        <div className="relative">
          <div className="aspect-square max-w-sm mx-auto bg-gradient-to-br from-primary/10 to-primary/5 rounded-3xl border-2 border-dashed border-primary/30 flex flex-col items-center justify-center p-6">
            <motion.div
              animate={bagItems.length === correctCount ? { scale: [1, 1.05, 1] } : {}}
              transition={{ duration: 0.5, repeat: bagItems.length === correctCount ? Infinity : 0, repeatDelay: 1 }}
              className="text-center"
            >
              <span className="text-6xl md:text-7xl block mb-4">🎒</span>
              <p className="text-lg font-semibold text-foreground">Рюкзак</p>
            </motion.div>

            {/* Items in bag */}
            <div className="flex flex-wrap justify-center gap-2 mt-6">
              {bagItems.map((item) => (
                <motion.span
                  key={item.id}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  className="text-2xl bg-card rounded-lg p-2 shadow-sm"
                >
                  {item.emoji}
                </motion.span>
              ))}
            </div>

            {/* Star animation */}
            <AnimatePresence>
              {showStar && (
                <motion.div
                  initial={{ scale: 0, rotate: 0 }}
                  animate={{ scale: [0, 1.5, 1], rotate: 360 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="absolute top-4 right-4 text-4xl"
                >
                  ⭐
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Completion */}
      <AnimatePresence>
        {bagItems.length === correctCount && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 bg-success/10 rounded-2xl text-center"
          >
            <span className="text-4xl block mb-2">🎉</span>
            <p className="text-lg font-semibold text-success">
              Отлично! Портфель собран!
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
