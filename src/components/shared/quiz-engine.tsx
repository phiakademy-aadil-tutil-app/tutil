"use client"
import { useState } from "react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function QuizEngine({ mockMode = false }: { mockMode?: boolean }) {
  const [currentQ, setCurrentQ] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [showAnswer, setShowAnswer] = useState(false)
  const [score, setScore] = useState(0)

  // Hardcoded for demonstration flow. 
  // In production, this would accept a JSON array from the `mcqs` database table.
  const questions = [
    { question: "What is the primary function of chlorophyll in plants?", options: ["Absorb water", "Absorb light energy", "Store glucose", "Release oxygen"], correct: 1 },
    { question: "Which of the following is extremely useful in tracking state across renders in React?", options: ["Tailwind", "useContext", "useState", "Prisma"], correct: 2 }
  ]

  const handleSelect = (idx: number) => {
    if (!showAnswer) setSelected(idx)
  }

  const handleSubmit = () => {
    setShowAnswer(true)
    if (selected === questions[currentQ].correct) setScore(s => s + 1)
  }

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
       setCurrentQ(c => c + 1)
       setSelected(null)
       setShowAnswer(false)
    } else {
       // Magic state for finished quiz scoreboard
       setCurrentQ(-1) 
    }
  }

  if (currentQ === -1) {
    return (
       <Card className="w-full max-w-xl mx-auto shadow-sm border-emerald-200 dark:border-emerald-900/50 bg-emerald-50 dark:bg-emerald-950/20">
         <CardHeader className="text-center">
            <CardTitle className="text-2xl text-emerald-700 dark:text-emerald-400">Quiz Completed!</CardTitle>
         </CardHeader>
         <CardContent className="text-center text-5xl font-bold py-6 text-emerald-600 dark:text-emerald-500">
            {score} <span className="text-2xl text-emerald-400">/ {questions.length}</span>
         </CardContent>
         <CardFooter className="flex justify-center">
            <Button onClick={() => { setCurrentQ(0); setScore(0); setSelected(null); setShowAnswer(false) }} className="bg-emerald-600 hover:bg-emerald-700 text-white border-0">Retake Module</Button>
         </CardFooter>
       </Card>
    )
  }

  const q = questions[currentQ]

  return (
    <Card className="w-full max-w-xl mx-auto shadow-sm border dark:border-slate-800">
      <CardHeader>
         <div className="flex justify-between items-center mb-4">
            <span className="text-xs text-sky-600 dark:text-sky-400 font-bold uppercase tracking-wider bg-sky-100 dark:bg-sky-900/30 px-2 py-1 rounded-md">Question {currentQ + 1} of {questions.length}</span>
            <span className="text-xs text-slate-500 font-semibold tracking-wider">Score: {score}</span>
         </div>
         <CardTitle className="text-xl leading-relaxed">{q.question}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
         {q.options.map((opt, idx) => {
            const isSelected = selected === idx;
            const isCorrect = showAnswer && idx === q.correct
            const isWrong = showAnswer && isSelected && idx !== q.correct
            
            return (
              <button 
                key={idx}
                onClick={() => handleSelect(idx)}
                className={cn(
                  "p-4 text-left rounded-xl transition-all border-2 text-sm md:text-base font-medium",
                  isSelected && !showAnswer ? "border-sky-500 bg-sky-50 dark:bg-sky-950/30 dark:border-sky-500" : "border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700",
                  isCorrect && "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300",
                  isWrong && "border-rose-500 bg-rose-50 dark:bg-rose-950/30 text-rose-800 dark:text-rose-300",
                  !isSelected && !isCorrect && !isWrong && "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
                )}
              >
                 <span className="font-bold mr-3 text-slate-400 dark:text-slate-500">{String.fromCharCode(65 + idx)}.</span>
                 {opt}
              </button>
            )
         })}
      </CardContent>
      <CardFooter className="flex justify-end pt-4 border-t dark:border-slate-800">
         {!showAnswer ? (
             <Button onClick={handleSubmit} disabled={selected === null} className="bg-sky-500 hover:bg-sky-600 px-8 text-white border-0">Submit Output</Button>
         ) : (
             <Button onClick={handleNext} className="px-8 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 dark:text-slate-900 text-white">Next Question</Button>
         )}
      </CardFooter>
    </Card>
  )
}
