"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface GreetingScenario {
  id: string
  situation: string
  icon: string
  correctGreeting: string
  wrongGreetings: string[]
  explanation: string
}

const scenarios: GreetingScenario[] = [
  {
    id: "morning",
    situation: "Утром ты встретил учительницу в коридоре",
    icon: "🌅",
    correctGreeting: "Доброе утро, Мария Ивановна!",
    wrongGreetings: ["Привет!", "Здорово!"],
    explanation: "Учителя называем по имени и отчеству",
  },
  {
    id: "help",
    situation: "Тебе нужна помощь на уроке",
    icon: "✋",
    correctGreeting: "Извините, можно задать вопрос?",
    wrongGreetings: ["Эй, помогите!", "Я не понял!"],
    explanation: "Всегда говори вежливо и поднимай руку",
  },
  {
    id: "thanks",
    situation: "Учитель помог тебе с заданием",
    icon: "📚",
    correctGreeting: "Спасибо большое!",
    wrongGreetings: ["Ага, понял", "Ок"],
    explanation: "Благодарить учителя - это вежливо",
  },
  {
    id: "leaving",
    situation: "Уроки закончились, ты уходишь домой",
    icon: "🚪",
    correctGreeting: "До свидания, Анна Петровна!",
    wrongGreetings: ["Пока!", "Я пошёл!"],
    explanation: "Прощаемся вежливо, по имени-отчеству",
  },
  {
    id: "late",
    situation: "Ты опоздал на урок",
    icon: "⏰",
    correctGreeting: "Извините за опоздание. Можно войти?",
    wrongGreetings: ["Я тут!", "Пробки были!"],
    explanation: "Нужно извиниться и спросить разрешения",
  },
  {
    id: "request",
    situation: "Тебе нужно выйти из класса",
    icon: "🚻",
    correctGreeting: "Можно выйти, пожалуйста?",
    wrongGreetings: ["Мне надо выйти!", "Я выйду"],
    explanation: "Всегда спрашиваем разрешения",
  },
]

export function TeacherGreeting() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [completedCount, setCompletedCount] = useState(0)
  const [showExplanation, setShowExplanation] = useState(false)

  const currentScenario = scenarios[currentIndex]
  const isAllCompleted = completedCount === scenarios.length

  const allOptions = useMemo(() => {
    return [
      { text: currentScenario.correctGreeting, isCorrect: true },
      ...currentScenario.wrongGreetings.map((text) => ({ text, isCorrect: false })),
    ].sort(() => Math.random() - 0.5)
  }, [currentScenario])

  const handleSelect = (option: { text: string; isCorrect: boolean }) => {
    if (selectedAnswer !== null) return
    
    setSelectedAnswer(option.text)
    setIsCorrect(option.isCorrect)
    setShowExplanation(true)

    if (option.isCorrect) {
      setTimeout(() => {
        setCompletedCount((prev) => prev + 1)
        if (currentIndex < scenarios.length - 1) {
          setTimeout(() => {
            setCurrentIndex((prev) => prev + 1)
            setSelectedAnswer(null)
            setIsCorrect(null)
            setShowExplanation(false)
          }, 1000)
        }
      }, 1200)
    }
  }

  const handleRetry = () => {
    setSelectedAnswer(null)
    setIsCorrect(null)
    setShowExplanation(false)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Как обращаться к учителю
          </h2>
          <p className="text-muted-foreground mt-1">
            Выбери вежливый ответ
          </p>
        </div>
        <div className="flex gap-1">
          {scenarios.map((_, index) => (
            <span key={index} className="text-xl">
              {index < completedCount ? "⭐" : "☆"}
            </span>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isAllCompleted ? (
          <motion.div
            key="completed"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <span className="text-6xl block mb-4">🎓</span>
            <h3 className="text-2xl font-bold text-success mb-2">
              Ты настоящий вежливый ученик!
            </h3>
            <p className="text-muted-foreground">
              Учителя будут рады работать с тобой
            </p>
          </motion.div>
        ) : (
          <motion.div
            key={currentScenario.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Situation Card */}
            <div className="p-6 bg-gradient-to-br from-secondary/50 to-secondary/30 rounded-2xl">
              <div className="text-center">
                <span className="text-5xl block mb-4">{currentScenario.icon}</span>
                <p className="text-lg md:text-xl font-medium text-foreground">
                  {currentScenario.situation}
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Что ты скажешь?
                </p>
              </div>
            </div>

            {/* Options */}
            <div className="space-y-3">
              {allOptions.map((option, index) => {
                const isSelected = selectedAnswer === option.text
                const showResult = isSelected && showExplanation

                return (
                  <motion.button
                    key={`${currentScenario.id}-${index}`}
                    onClick={() => handleSelect(option)}
                    disabled={selectedAnswer !== null}
                    whileHover={selectedAnswer === null ? { scale: 1.01 } : {}}
                    className={cn(
                      "w-full p-4 rounded-xl text-left font-medium transition-all border-2",
                      showResult
                        ? option.isCorrect
                          ? "bg-success/10 border-success text-success"
                          : "bg-destructive/10 border-destructive text-destructive"
                        : selectedAnswer !== null
                        ? "bg-muted border-transparent text-muted-foreground opacity-50"
                        : "bg-card border-border hover:border-accent text-foreground"
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-lg">💬</span>
                      &quot;{option.text}&quot;
                    </span>
                  </motion.button>
                )
              })}
            </div>

            {/* Explanation */}
            <AnimatePresence>
              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={cn(
                    "p-4 rounded-xl text-center",
                    isCorrect ? "bg-success/10" : "bg-destructive/10"
                  )}
                >
                  <p className={cn(
                    "font-medium",
                    isCorrect ? "text-success" : "text-destructive"
                  )}>
                    {isCorrect ? "Отлично!" : "Не совсем..."} {currentScenario.explanation}
                  </p>
                  {!isCorrect && (
                    <button
                      onClick={handleRetry}
                      className="mt-3 px-4 py-2 bg-accent text-accent-foreground rounded-lg font-medium text-sm"
                    >
                      Попробовать снова
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
