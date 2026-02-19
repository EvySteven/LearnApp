import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { QuizWithQuestions, Result } from '../../types'
import { Clock, Trophy } from 'lucide-react'

export function QuizPage() {
  const { id } = useParams<{ id: string }>()
  const [quiz, setQuiz] = useState<QuizWithQuestions | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState<Result | null>(null)

  useEffect(() => {
    if (id) fetchQuiz(id)
  }, [id])

  const fetchQuiz = async (quizId: string) => {
    const { data, error } = await supabase
      .from('quizzes')
      .select(`
        *,
        questions (
          *,
          answers (*)
        )
      `)
      .eq('id', quizId)
      .single()

    if (error) console.error('Error fetching quiz:', error)
    else setQuiz(data)
    
    setLoading(false)
  }

  const handleAnswerSelect = (questionId: string, answerId: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerId
    }))
  }

  const calculateScore = () => {
    if (!quiz) return 0
    
    let correct = 0
    quiz.questions.forEach(question => {
      const selectedAnswerId = answers[question.id]
      const selectedAnswer = question.answers.find(a => a.id === selectedAnswerId)
      if (selectedAnswer?.is_correct) correct++
    })
    
    return Math.round((correct / quiz.questions.length) * 100)
  }

  const handleSubmit = async () => {
    if (!quiz) return
    
    setSubmitting(true)
    
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('User not authenticated')

      const score = calculateScore()

      const { data, error } = await supabase
        .from('results')
        .insert([
          {
            user_id: user.id,
            quiz_id: quiz.id,
            score
          }
        ])
        .select()
        .single()

      if (error) throw error
      setResult(data)
    } catch (error) {
      console.error('Error submitting quiz:', error)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!quiz) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">Quiz non trouvé</h2>
        <Link to="/student" className="text-blue-600 hover:underline">
          Retour au tableau de bord
        </Link>
      </div>
    )
  }

  if (result) {
    return (
      <div className="space-y-6">
        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <Trophy className="h-16 w-16 mx-auto text-yellow-500 mb-4" />
            <CardTitle className="text-2xl">Quiz terminé !</CardTitle>
            <CardDescription>
              Votre score : {result.score}%
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div className="text-6xl font-bold text-blue-600">
              {result.score}%
            </div>
            <p className="text-gray-600">
              {result.score >= 80 
                ? 'Excellent travail !' 
                : result.score >= 60 
                ? 'Bon travail !' 
                : 'Continuez à pratiquer !'
              }
            </p>
            <Link to="/student">
              <Button className="w-full">
                Retour au tableau de bord
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  const question = quiz.questions[currentQuestion]
  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-gray-900">{quiz.title}</h1>
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="mr-1 h-4 w-4" />
            Question {currentQuestion + 1} sur {quiz.questions.length}
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">{question.question_text}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {question.answers.map((answer) => (
            <div
              key={answer.id}
              className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                answers[question.id] === answer.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleAnswerSelect(question.id, answer.id)}
            >
              <div className="flex items-center">
                <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                  answers[question.id] === answer.id
                    ? 'border-blue-500 bg-blue-500'
                    : 'border-gray-300'
                }`}>
                  {answers[question.id] === answer.id && (
                    <div className="w-full h-full rounded-full bg-white scale-50"></div>
                  )}
                </div>
                <span className="text-gray-700">{answer.answer_text}</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
          disabled={currentQuestion === 0}
        >
          Précédent
        </Button>
        
        {currentQuestion === quiz.questions.length - 1 ? (
          <Button
            onClick={handleSubmit}
            disabled={!answers[question.id] || submitting}
            className="bg-green-600 hover:bg-green-700"
          >
            {submitting ? 'Soumission...' : 'Terminer le quiz'}
          </Button>
        ) : (
          <Button
            onClick={() => setCurrentQuestion(prev => prev + 1)}
            disabled={!answers[question.id]}
          >
            Suivant
          </Button>
        )}
      </div>
    </div>
  )
}
