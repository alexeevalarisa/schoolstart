"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface Word {
  id: number
  word: string
  icon: string
  definition: string
  example: string
  category: "место" | "предмет" | "человек" | "действие"
}

const vocabulary: Word[] = [
  { id: 1, word: "Урок", icon: "📖", definition: "Время, когда учитель объясняет новое, а ученики учатся", example: "Урок математики длится 40 минут", category: "действие" },
  { id: 2, word: "Перемена", icon: "⏰", definition: "Отдых между уроками, можно поиграть и перекусить", example: "На перемене я играю с друзьями", category: "действие" },
  { id: 3, word: "Класс", icon: "🏫", definition: "Комната, где проходят уроки, с партами и доской", example: "Наш класс на втором этаже", category: "место" },
  { id: 4, word: "Парта", icon: "🪑", definition: "Стол для ученика, за которым сидят и пишут", example: "Я сижу за первой партой", category: "предмет" },
  { id: 5, word: "Дневник", icon: "📓", definition: "Книжка, где записывают расписание и оценки", example: "Учитель поставил пятёрку в дневник", category: "предмет" },
  { id: 6, word: "Учитель", icon: "👩‍🏫", definition: "Взрослый, который учит детей новому и помогает им", example: "Наша учительница очень добрая", category: "человек" },
  { id: 7, word: "Одноклассник", icon: "👦", definition: "Ребёнок, который учится с тобой в одном классе", example: "Петя - мой одноклассник и друг", category: "человек" },
  { id: 8, word: "Доска", icon: "📋", definition: "Место на стене, где учитель пишет мелом или маркером", example: "Учитель написал задание на доске", category: "предмет" },
  { id: 9, word: "Звонок", icon: "🔔", definition: "Сигнал, который говорит о начале или конце урока", example: "Звонок прозвенел - урок начался!", category: "действие" },
  { id: 10, word: "Столовая", icon: "🍽️", definition: "Место в школе, где можно покушать", example: "В столовой вкусные пирожки", category: "место" },
  { id: 11, word: "Библиотека", icon: "📚", definition: "Комната с книгами, которые можно почитать или взять домой", example: "Я взял книгу в библиотеке", category: "место" },
  { id: 12, word: "Оценка", icon: "⭐", definition: "Цифра от 1 до 5, которая показывает, как хорошо ты выполнил задание", example: "Я получил пятёрку за диктант!", category: "действие" },
  { id: 13, word: "Домашнее задание", icon: "📝", definition: "Работа, которую нужно сделать дома после уроков", example: "Домашнее задание - прочитать сказку", category: "действие" },
  { id: 14, word: "Директор", icon: "👔", definition: "Главный человек в школе, который руководит всем", example: "Директор поздравил нас с праздником", category: "человек" },
  { id: 15, word: "Спортзал", icon: "🏃", definition: "Большой зал для уроков физкультуры и игр", example: "В спортзале мы играли в мяч", category: "место" },
  { id: 16, word: "Тетрадь", icon: "📒", definition: "Книжечка с чистыми страницами для записей", example: "У меня тетрадь в клеточку для математики", category: "предмет" },
]

const categories = [
  { key: "все", label: "Все", color: "bg-primary" },
  { key: "место", label: "Места", color: "bg-success" },
  { key: "предмет", label: "Предметы", color: "bg-secondary" },
  { key: "человек", label: "Люди", color: "bg-accent" },
  { key: "действие", label: "Действия", color: "bg-warning" },
]

export function SchoolVocabulary() {
  const [selectedCategory, setSelectedCategory] = useState<string>("все")
  const [expandedWord, setExpandedWord] = useState<number | null>(null)
  const [learnedWords, setLearnedWords] = useState<Set<number>>(new Set())

  const filteredWords = selectedCategory === "все" 
    ? vocabulary 
    : vocabulary.filter(w => w.category === selectedCategory)

  const handleLearnWord = (id: number) => {
    setLearnedWords(prev => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  const progress = Math.round((learnedWords.size / vocabulary.length) * 100)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Словарь первоклассника
          </h2>
          <p className="text-muted-foreground mt-1">
            Нажми на карточку, чтобы узнать значение
          </p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 bg-muted rounded-xl">
          <span className="text-sm text-muted-foreground">Выучено:</span>
          <span className="font-bold text-foreground">{learnedWords.size} / {vocabulary.length}</span>
        </div>
      </div>

      {/* Progress */}
      <div className="space-y-2">
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-success rounded-full"
            animate={{ width: `${progress}%` }}
          />
        </div>
        {progress === 100 && (
          <p className="text-center text-success font-medium text-sm">
            Молодец! Ты выучил все слова!
          </p>
        )}
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setSelectedCategory(cat.key)}
            className={cn(
              "px-4 py-2 rounded-lg font-medium text-sm transition-all",
              selectedCategory === cat.key
                ? `${cat.color} text-white shadow-md`
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Words Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredWords.map((word) => {
            const isExpanded = expandedWord === word.id
            const isLearned = learnedWords.has(word.id)
            const categoryColor = categories.find(c => c.key === word.category)?.color || "bg-primary"

            return (
              <motion.div
                key={word.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => setExpandedWord(isExpanded ? null : word.id)}
                className={cn(
                  "relative cursor-pointer rounded-xl border-2 transition-all bg-card",
                  isExpanded ? "border-primary" : "border-border hover:border-primary/50",
                  isLearned && "ring-2 ring-success ring-offset-2"
                )}
              >
                {isLearned && (
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-success rounded-full flex items-center justify-center z-10">
                    <span className="text-white text-xs">✓</span>
                  </div>
                )}

                <div className="p-4">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center text-xl",
                      categoryColor
                    )}>
                      {word.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{word.word}</h3>
                      <span className={cn(
                        "text-xs px-2 py-0.5 rounded-full text-white inline-block",
                        categoryColor
                      )}>
                        {word.category}
                      </span>
                    </div>
                    <svg 
                      className={cn("w-5 h-5 text-muted-foreground transition-transform", isExpanded && "rotate-180")} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 mt-4 border-t border-dashed border-border space-y-3">
                          <div className="p-3 bg-muted/50 rounded-lg">
                            <p className="text-xs text-muted-foreground mb-1">Что это значит:</p>
                            <p className="text-sm font-medium text-foreground">{word.definition}</p>
                          </div>
                          <div className="p-3 bg-secondary/30 rounded-lg">
                            <p className="text-xs text-muted-foreground mb-1">Пример:</p>
                            <p className="text-sm italic text-foreground">&quot;{word.example}&quot;</p>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleLearnWord(word.id)
                            }}
                            className={cn(
                              "w-full py-2 rounded-lg font-medium text-sm transition-all",
                              isLearned 
                                ? "bg-muted text-muted-foreground" 
                                : "bg-success text-white hover:bg-success/90"
                            )}
                          >
                            {isLearned ? "Повторить позже" : "Запомнил!"}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

    </div>
  )
}
