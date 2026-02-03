"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface RuleScenario {
  id: string
  question: string
  options: {
    text: string
    isCorrect: boolean
    feedback: string
  }[]
}

const scenarios: RuleScenario[] = [
  {
    id: "entering",
    question: "Ты заходишь в класс. Что нужно сделать?",
    options: [
      { text: "Поздороваться с учителем", isCorrect: true, feedback: "Молодец! Вежливость - это важно!" },
      { text: "Сразу сесть за парту", isCorrect: false, feedback: "Сначала нужно поздороваться" },
      { text: "Побежать к друзьям", isCorrect: false, feedback: "В классе мы не бегаем" },
    ],
  },
  {
    id: "question",
    question: "У тебя есть вопрос к учителю. Как правильно?",
    options: [
      { text: "Крикнуть вопрос громко", isCorrect: false, feedback: "Кричать нельзя!" },
      { text: "Поднять руку и подождать", isCorrect: true, feedback: "Отлично! Поднятая рука - знак для учителя" },
      { text: "Встать и подойти к учителю", isCorrect: false, feedback: "На уроке мы сидим за партой" },
    ],
  },
  {
    id: "homework",
    question: "Учитель задал домашнее задание. Что делать?",
    options: [
      { text: "Записать в дневник", isCorrect: true, feedback: "Правильно! Так ты ничего не забудешь" },
      { text: "Запомнить в голове", isCorrect: false, feedback: "Лучше записать - так надёжнее" },
      { text: "Спросить потом у друга", isCorrect: false, feedback: "Друг тоже может забыть" },
    ],
  },
  {
    id: "bell",
    question: "Прозвенел звонок на перемену. Как уйти?",
    options: [
      { text: "Выбежать первым!", isCorrect: false, feedback: "Бегать в классе опасно!" },
      { text: "Дождаться разрешения учителя", isCorrect: true, feedback: "Верно! Учитель скажет, когда можно идти" },
      { text: "Начать собирать вещи до звонка", isCorrect: false, feedback: "Урок ещё не закончился" },
    ],
  },
  {
    id: "mistake",
    question: "Ты сделал ошибку в тетради. Что делать?",
    options: [
      { text: "Аккуратно зачеркнуть и исправить", isCorrect: true, feedback: "Молодец! Ошибки - это нормально" },
      { text: "Вырвать страницу", isCorrect: false, feedback: "Не нужно! Просто аккуратно исправь" },
      { text: "Замазать всё ручкой", isCorrect: false, feedback: "Так будет неаккуратно" },
    ],
  },
]

export function LessonRules() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [completedCount, setCompletedCount] = useState(0)
  const [showFeedback, setShowFeedback] = useState(false)

  const currentScenario = scenarios[currentIndex]
  const isAllCompleted = completedCount === scenarios.length

  const handleAnswer = (optionIndex: number) => {
    if (selectedAnswer !== null) return
    
    setSelectedAnswer(optionIndex)
    const correct = currentScenario.options[optionIndex].isCorrect
    setIsCorrect(correct)
    setShowFeedback(true)

    if (correct) {
      setTimeout(() => {
        setCompletedCount((prev) => prev + 1)
        if (currentIndex < scenarios.length - 1) {
          setTimeout(() => {
            setCurrentIndex((prev) => prev + 1)
            setSelectedAnswer(null)
            setIsCorrect(null)
            setShowFeedback(false)
          }, 800)
        }
      }, 1000)
    }
  }

  const handleRetry = () => {
    setSelectedAnswer(null)
    setIsCorrect(null)
    setShowFeedback(false)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Правила на уроке
          </h2>
          <p className="text-muted-foreground mt-1">
            Выбери правильный ответ
          </p>
        </div>
        <div className="flex items-center gap-2">
          {scenarios.map((_, index) => (
            <div
              key={index}
              className={cn(
                "w-8 h-2 rounded-full transition-all",
                index < completedCount
                  ? "bg-success"
                  : index === currentIndex
                  ? "bg-primary"
                  : "bg-muted"
              )}
            />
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
            <span className="text-6xl block mb-4">🏆</span>
            <h3 className="text-2xl font-bold text-success">
              Ты знаешь все правила урока!
            </h3>
          </motion.div>
        ) : (
          <motion.div
            key={currentScenario.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Question */}
            <div className="p-6 bg-muted/50 rounded-2xl">
              <div className="flex items-start gap-4">
                <span className="text-3xl">🤔</span>
                <p className="text-lg md:text-xl font-medium text-foreground">
                  {currentScenario.question}
                </p>
              </div>
            </div>

            {/* Options */}
            <div className="space-y-3">
              {currentScenario.options.map((option, index) => {
                const isSelected = selectedAnswer === index
                const showResult = isSelected && showFeedback
                
                return (
                  <motion.button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={selectedAnswer !== null && !(!option.isCorrect && isSelected)}
                    whileHover={selectedAnswer === null ? { scale: 1.01 } : {}}
                    whileTap={selectedAnswer === null ? { scale: 0.99 } : {}}
                    className={cn(
                      "w-full p-4 rounded-xl text-left font-medium transition-all border-2",
                      showResult
                        ? option.isCorrect
                          ? "bg-success/10 border-success text-success"
                          : "bg-destructive/10 border-destructive text-destructive"
                        : selectedAnswer !== null
                        ? "bg-muted border-transparent text-muted-foreground opacity-50"
                        : "bg-card border-border hover:border-primary text-foreground"
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold",
                        showResult && option.isCorrect ? "bg-success text-success-foreground" : "",
                        showResult && !option.isCorrect ? "bg-destructive text-destructive-foreground" : "",
                        !showResult ? "bg-muted text-muted-foreground" : ""
                      )}>
                        {String.fromCharCode(65 + index)}
                      </span>
                      {option.text}
                    </span>
                  </motion.button>
                )
              })}
            </div>

            {/* Feedback */}
            <AnimatePresence>
              {showFeedback && selectedAnswer !== null && (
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
                    {currentScenario.options[selectedAnswer].feedback}
                  </p>
                  {!isCorrect && (
                    <button
                      onClick={handleRetry}
                      className="mt-3 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-sm"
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
