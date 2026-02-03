"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface BehaviorCard {
  id: string
  icon: string
  behavior: string
  isGood: boolean
  explanation: string
}

const behaviors: BehaviorCard[] = [
  { id: "1", icon: "🤫", behavior: "Тихо слушать учителя", isGood: true, explanation: "Так ты лучше всё поймёшь!" },
  { id: "2", icon: "📱", behavior: "Играть в телефон на уроке", isGood: false, explanation: "Телефон отвлекает от учёбы" },
  { id: "3", icon: "🙋", behavior: "Поднимать руку, чтобы ответить", isGood: true, explanation: "Так учитель тебя заметит" },
  { id: "4", icon: "🗣️", behavior: "Кричать с места", isGood: false, explanation: "Кричать нельзя - это мешает всем" },
  { id: "5", icon: "📚", behavior: "Аккуратно вести тетрадь", isGood: true, explanation: "Аккуратность очень важна" },
  { id: "6", icon: "🍬", behavior: "Есть конфеты на уроке", isGood: false, explanation: "На уроке мы учимся, а не едим" },
  { id: "7", icon: "🤝", behavior: "Помогать однокласснику", isGood: true, explanation: "Друзья всегда помогают" },
  { id: "8", icon: "😴", behavior: "Спать на парте", isGood: false, explanation: "На уроке нужно быть внимательным" },
  { id: "9", icon: "✏️", behavior: "Записывать домашнее задание", isGood: true, explanation: "Так ты ничего не забудешь" },
  { id: "10", icon: "🏃", behavior: "Бегать по классу", isGood: false, explanation: "Бегать опасно - можно упасть" },
]

export function BehaviorQuiz() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [feedback, setFeedback] = useState<{ show: boolean; isCorrect: boolean; text: string }>({
    show: false,
    isCorrect: false,
    text: "",
  })
  const [score, setScore] = useState({ good: 0, total: 0 })

  const currentCard = behaviors[currentIndex]
  const isCompleted = currentIndex >= behaviors.length

  const handleAnswer = (userSaidGood: boolean) => {
    if (!currentCard || feedback.show) return

    const isCorrect = userSaidGood === currentCard.isGood

    setFeedback({
      show: true,
      isCorrect,
      text: isCorrect ? currentCard.explanation : `Подумай ещё! ${currentCard.explanation}`,
    })

    setTimeout(() => {
      if (isCorrect) {
        setScore((prev) => ({ good: prev.good + 1, total: prev.total + 1 }))
        setCurrentIndex((prev) => prev + 1)
      }
      setFeedback({ show: false, isCorrect: false, text: "" })
    }, 1500)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Хорошо или плохо?
          </h2>
          <p className="text-muted-foreground mt-1">
            Оцени поведение
          </p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 bg-muted rounded-xl">
          <span className="text-sm text-muted-foreground">Правильно:</span>
          <span className="font-bold text-foreground">{score.good} / {behaviors.length}</span>
        </div>
      </div>

      {/* Progress */}
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-primary rounded-full"
          animate={{ width: `${(currentIndex / behaviors.length) * 100}%` }}
        />
      </div>

      <div className="max-w-md mx-auto">
        <AnimatePresence mode="wait">
          {isCompleted ? (
            <motion.div
              key="completed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <span className="text-6xl block mb-4">🌟</span>
              <h3 className="text-2xl font-bold text-success mb-2">
                Ты молодец!
              </h3>
              <p className="text-muted-foreground">
                Ты знаешь, как нужно вести себя в школе
              </p>
              <p className="text-xl font-bold text-primary mt-4">
                {score.good} из {behaviors.length} правильно
              </p>
            </motion.div>
          ) : currentCard ? (
            <motion.div
              key={currentCard.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6"
            >
              {/* Card */}
              <div className="relative bg-card rounded-2xl border border-border p-8 text-center">
                <span className="text-6xl block mb-4">{currentCard.icon}</span>
                <p className="text-xl font-medium text-foreground">
                  {currentCard.behavior}
                </p>

                {/* Feedback Overlay */}
                <AnimatePresence>
                  {feedback.show && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className={cn(
                        "absolute inset-0 rounded-2xl flex items-center justify-center p-6",
                        feedback.isCorrect ? "bg-success/95" : "bg-warning/95"
                      )}
                    >
                      <div className="text-center text-white">
                        <span className="text-4xl block mb-2">
                          {feedback.isCorrect ? "🎉" : "🤔"}
                        </span>
                        <p className="font-medium">{feedback.text}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Buttons */}
              <div className="flex justify-center gap-4">
                <motion.button
                  onClick={() => handleAnswer(false)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex flex-col items-center gap-2 px-8 py-4 bg-destructive/10 hover:bg-destructive/20 text-destructive rounded-2xl transition-colors"
                >
                  <span className="text-3xl">👎</span>
                  <span className="font-medium">Плохо</span>
                </motion.button>
                <motion.button
                  onClick={() => handleAnswer(true)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex flex-col items-center gap-2 px-8 py-4 bg-success/10 hover:bg-success/20 text-success rounded-2xl transition-colors"
                >
                  <span className="text-3xl">👍</span>
                  <span className="font-medium">Хорошо</span>
                </motion.button>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  )
}
