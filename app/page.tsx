"use client"

import { useState } from "react"
import { BackpackGame } from "@/components/backpack-game"
import { LessonRules } from "@/components/lesson-rules"
import { TeacherGreeting } from "@/components/teacher-greeting"
import { BehaviorQuiz } from "@/components/behavior-quiz"
import { SchoolVocabulary } from "@/components/school-vocabulary"
import { RewardButton } from "@/components/reward-button"
import { cn } from "@/lib/utils"

const sections = [
  { id: "backpack", label: "Портфель", icon: "🎒", component: BackpackGame },
  { id: "rules", label: "Правила", icon: "📋", component: LessonRules },
  { id: "greeting", label: "Обращение", icon: "👋", component: TeacherGreeting },
  { id: "behavior", label: "Поведение", icon: "✨", component: BehaviorQuiz },
  { id: "vocabulary", label: "Словарь", icon: "📖", component: SchoolVocabulary },
]

export default function Home() {
  const [activeSection, setActiveSection] = useState("backpack")
  const ActiveComponent = sections.find(s => s.id === activeSection)?.component || BackpackGame

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-xl">🎓</span>
              </div>
              <div>
                <h1 className="text-lg font-semibold text-foreground">Первый класс</h1>
                <p className="text-xs text-muted-foreground">Интерактивный гид</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Добро пожаловать в школу
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight mb-6">
              Привет,{" "}
              <span className="text-primary">первоклассник!</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Узнай, что тебя ждёт в школе. Собери портфель, выучи правила и подготовься к первому учебному дню.
            </p>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <nav className="sticky top-[73px] z-40 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm whitespace-nowrap transition-all",
                  activeSection === section.id
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                <span>{section.icon}</span>
                <span className="hidden sm:inline">{section.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <div className="bg-card rounded-2xl border border-border shadow-sm p-6 md:p-10">
          <ActiveComponent />
        </div>

        {/* Reward Section */}
        <div className="mt-8 md:mt-12 bg-gradient-to-br from-primary/5 via-accent/5 to-success/5 rounded-2xl border border-border p-6 md:p-10">
          <RewardButton />
        </div>
      </div>

    </main>
  )
}
