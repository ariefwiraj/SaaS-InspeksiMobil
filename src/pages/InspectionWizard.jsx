import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { flattenChecklist } from "@/data/checklist"
import { Button } from "@/components/ui/button"

export default function InspectionWizard() {
  const { id, stepId } = useParams()
  const navigate = useNavigate()
  
  const [steps, setSteps] = useState([])
  const [currentStepData, setCurrentStepData] = useState(null)
  const [answers, setAnswers] = useState({})

  const currentStepNum = parseInt(stepId) || 1

  useEffect(() => {
    const flatSteps = flattenChecklist()
    setSteps(flatSteps)
    
    // Load existing
    const saved = localStorage.getItem(`inspection_${id}`)
    if (saved) {
      const parsed = JSON.parse(saved)
      if (parsed.answers) setAnswers(parsed.answers)
    } else {
      // invalid id, redirect
      navigate("/dashboard")
    }
  }, [id, navigate])

  useEffect(() => {
    if (steps.length > 0) {
      if (currentStepNum > steps.length) {
        // Finish wizard
        saveAndCalculateResult()
      } else {
        setCurrentStepData(steps[currentStepNum - 1])
      }
    }
  }, [currentStepNum, steps])

  const saveAndCalculateResult = () => {
    const saved = JSON.parse(localStorage.getItem(`inspection_${id}`))
    
    // Calculate total score percentage
    let totalScore = 0
    let maxPossibleScore = 0
    
    steps.forEach(s => {
      const maxQScore = Math.max(...s.options.map(o => o.score))
      maxPossibleScore += maxQScore
      
      const answerVal = answers[s.id]
      if (answerVal) {
        const selectedOpt = s.options.find(o => o.value === answerVal)
        if (selectedOpt) totalScore += selectedOpt.score
      }
    })
    
    const percentage = Math.round((totalScore / maxPossibleScore) * 100) || 0
    
    let status = "Aman"
    if (percentage < 50) status = "Risiko Tinggi"
    else if (percentage < 80) status = "Perlu Perhatian"

    const finalData = {
      ...saved,
      answers,
      score: percentage,
      status
    }
    
    localStorage.setItem(`inspection_${id}`, JSON.stringify(finalData))
    
    // update list history
    const history = JSON.parse(localStorage.getItem("inspections") || "[]")
    const existingIdx = history.findIndex(x => x.id === id)
    if (existingIdx > -1) {
      history[existingIdx] = finalData
    } else {
      history.unshift(finalData)
    }
    localStorage.setItem("inspections", JSON.stringify(history))
    
    navigate(`/inspection/${id}/result`, { replace: true })
  }

  const handleAnswer = (val) => {
    const newAnswers = { ...answers, [currentStepData.id]: val }
    setAnswers(newAnswers)
    
    // Auto save
    const saved = JSON.parse(localStorage.getItem(`inspection_${id}`) || "{}")
    localStorage.setItem(`inspection_${id}`, JSON.stringify({ ...saved, answers: newAnswers }))
    
    // Next step
    setTimeout(() => {
      navigate(`/inspection/${id}/step/${currentStepNum + 1}`)
    }, 400) // slight delay for visual feedback
  }

  if (!currentStepData) return <div className="p-8 text-center animate-pulse">Memuat...</div>

  return (
    <div className="flex flex-col h-full animate-in slide-in-from-right-4 duration-300">
      <div className="mb-8">
        <h2 className="text-sm font-bold text-primary mb-1 uppercase tracking-wider">
          {currentStepData.categoryName} ({currentStepData.currentInCat}/{currentStepData.totalInCat})
        </h2>
        <div className="w-full bg-muted h-2 rounded-full mb-6">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentStepNum / steps.length) * 100}%` }}
          />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold leading-tight">
          {currentStepData.text}
        </h1>
        {currentStepData.hint && (
          <p className="mt-3 text-muted-foreground bg-primary/5 p-3 rounded-lg border border-primary/10 text-sm">
            💡 <strong>Tip:</strong> {currentStepData.hint}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 mt-auto mb-8">
        {currentStepData.options.map((opt) => {
          const isSelected = answers[currentStepData.id] === opt.value
          return (
            <button
              key={opt.value}
              onClick={() => handleAnswer(opt.value)}
              className={`
                text-left p-4 rounded-xl border-2 transition-all relative overflow-hidden flex items-center
                ${isSelected 
                  ? "border-primary bg-primary/10 shadow-sm" 
                  : "border-border hover:border-primary/40 hover:bg-muted/50 bg-card"}
              `}
            >
              <span className={`text-lg font-medium ${isSelected ? "text-primary font-bold" : ""}`}>
                {opt.label}
              </span>
            </button>
          )
        })}
      </div>

      <div className="flex justify-between items-center mt-auto pt-4 border-t">
        <Button 
          variant="ghost" 
          onClick={() => navigate(`/inspection/${id}/step/${currentStepNum - 1}`)}
          disabled={currentStepNum === 1}
        >
          ← Sebelumnya
        </Button>
        <span className="text-sm text-muted-foreground font-medium">
          Langkah {currentStepNum} dari {steps.length}
        </span>
      </div>
    </div>
  )
}
