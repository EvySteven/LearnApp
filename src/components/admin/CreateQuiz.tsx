import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { ArrowLeft, Plus, Trash2 } from 'lucide-react'

export function CreateQuiz() {
  const navigate = useNavigate()
  const [lessons, setLessons] = useState<any[]>([])
  const [selectedLesson, setSelectedLesson] = useState('')
  const [title, setTitle] = useState('')
  const [questions, setQuestions] = useState([
    { question_text: '', answers: [{ answer_text: '', is_correct: false }, { answer_text: '', is_correct: false }] }
  ])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchLessons()
  }, [])

  const fetchLessons = async () => {
    const { data } = await supabase
      .from('lessons')
      .select('id, title, courses!inner(title)')
      .order('created_at', { ascending: false })
    
    setLessons(data || [])
  }

  const addQuestion = () => {
    setQuestions([...questions, { 
      question_text: '', 
      answers: [{ answer_text: '', is_correct: false }, { answer_text: '', is_correct: false }] 
    }])
  }

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index))
  }

  const updateQuestion = (index: number, field: string, value: string) => {
    const newQuestions = [...questions]
    newQuestions[index] = { ...newQuestions[index], [field]: value }
    setQuestions(newQuestions)
  }

  const addAnswer = (questionIndex: number) => {
    const newQuestions = [...questions]
    newQuestions[questionIndex].answers.push({ answer_text: '', is_correct: false })
    setQuestions(newQuestions)
  }

  const updateAnswer = (questionIndex: number, answerIndex: number, field: string, value: any) => {
    const newQuestions = [...questions]
    newQuestions[questionIndex].answers[answerIndex] = { 
      ...newQuestions[questionIndex].answers[answerIndex], 
      [field]: value 
    }
    setQuestions(newQuestions)
  }

  const removeAnswer = (questionIndex: number, answerIndex: number) => {
    const newQuestions = [...questions]
    newQuestions[questionIndex].answers = newQuestions[questionIndex].answers.filter((_, i) => i !== answerIndex)
    setQuestions(newQuestions)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (!selectedLesson || !title.trim()) {
      setError('Veuillez remplir tous les champs obligatoires')
      setLoading(false)
      return
    }

    try {
      // Créer le quiz
      const { data: quizData, error: quizError } = await supabase
        .from('quizzes')
        .insert([
          {
            lesson_id: selectedLesson,
            title
          }
        ])
        .select()
        .single()

      if (quizError) throw quizError

      // Créer les questions et réponses
      for (const question of questions) {
        if (!question.question_text.trim()) continue

        const { data: questionData, error: questionError } = await supabase
          .from('questions')
          .insert([
            {
              quiz_id: quizData.id,
              question_text: question.question_text
            }
          ])
          .select()
          .single()

        if (questionError) throw questionError

        for (const answer of question.answers) {
          if (!answer.answer_text.trim()) continue

          const { error: answerError } = await supabase
            .from('answers')
            .insert([
              {
                question_id: questionData.id,
                answer_text: answer.answer_text,
                is_correct: answer.is_correct
              }
            ])

          if (answerError) throw answerError
        }
      }

      console.log('Quiz créé:', quizData)
      navigate('/admin')
    } catch (error: any) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-6">
          <Button
            variant="outline"
            onClick={() => navigate('/admin')}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour au dashboard
          </Button>
          
          <h1 className="text-3xl font-bold text-gray-900">Créer un nouveau quiz</h1>
          <p className="text-gray-600 mt-2">
            Créez un quiz avec des questions et réponses
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Configuration du quiz</CardTitle>
            <CardDescription>
              Définissez les informations générales du quiz
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="lesson" className="text-sm font-medium">
                  Leçon *
                </label>
                <select
                  id="lesson"
                  value={selectedLesson}
                  onChange={(e) => setSelectedLesson(e.target.value)}
                  className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                  required
                  disabled={loading}
                >
                  <option value="">Sélectionnez une leçon</option>
                  {lessons.map((lesson) => (
                    <option key={lesson.id} value={lesson.id}>
                      {lesson.title} ({lesson.courses?.title})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-medium">
                  Titre du quiz *
                </label>
                <Input
                  id="title"
                  type="text"
                  placeholder="Ex: Quiz sur les bases de React"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Questions</h3>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={addQuestion}
                    disabled={loading}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Ajouter une question
                  </Button>
                </div>

                {questions.map((question, qIndex) => (
                  <Card key={qIndex} className="border-l-4 border-l-blue-500">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">
                          Question {qIndex + 1}
                        </CardTitle>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeQuestion(qIndex)}
                          disabled={loading}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Input
                        placeholder="Texte de la question..."
                        value={question.question_text}
                        onChange={(e) => updateQuestion(qIndex, 'question_text', e.target.value)}
                        disabled={loading}
                      />

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="text-sm font-medium">Réponses</label>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => addAnswer(qIndex)}
                            disabled={loading}
                          >
                            <Plus className="mr-2 h-3 w-3" />
                            Ajouter
                          </Button>
                        </div>

                        {question.answers.map((answer, aIndex) => (
                          <div key={aIndex} className="flex items-center space-x-2">
                            <input
                              type="radio"
                              name={`correct-${qIndex}`}
                              checked={answer.is_correct}
                              onChange={() => {
                                const newQuestions = [...questions]
                                newQuestions[qIndex].answers.forEach((a, i) => {
                                  a.is_correct = i === aIndex
                                })
                                setQuestions(newQuestions)
                              }}
                              disabled={loading}
                            />
                            <Input
                              placeholder={`Réponse ${aIndex + 1}`}
                              value={answer.answer_text}
                              onChange={(e) => updateAnswer(qIndex, aIndex, 'answer_text', e.target.value)}
                              disabled={loading}
                              className="flex-1"
                            />
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeAnswer(qIndex, aIndex)}
                              disabled={loading}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {error && (
                <div className="text-red-500 text-sm bg-red-50 p-3 rounded-md">
                  {error}
                </div>
              )}

              <div className="flex space-x-4">
                <Button
                  type="submit"
                  disabled={loading || !selectedLesson || !title.trim()}
                  className="flex-1"
                >
                  {loading ? 'Création...' : 'Créer le quiz'}
                </Button>
                
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/admin')}
                  disabled={loading}
                >
                  Annuler
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
