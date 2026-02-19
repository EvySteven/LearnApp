import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { CourseWithLessons } from '../../types'
import { Play, CheckCircle } from 'lucide-react'

export function CoursePage() {
  const { id } = useParams<{ id: string }>()
  const [course, setCourse] = useState<CourseWithLessons | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) fetchCourse(id)
  }, [id])

  const fetchCourse = async (courseId: string) => {
    const { data, error } = await supabase
      .from('courses')
      .select(`
        *,
        lessons (
          *,
          quiz (
            id,
            title
          )
        )
      `)
      .eq('id', courseId)
      .single()

    if (error) console.error('Error fetching course:', error)
    else setCourse(data)
    
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">Cours non trouvé</h2>
        <Link to="/student" className="text-blue-600 hover:underline">
          Retour au tableau de bord
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <Link to="/student" className="text-blue-600 hover:underline mb-4 inline-block">
          ← Retour aux cours
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">{course.title}</h1>
        <p className="text-gray-600 mt-2">{course.description}</p>
      </div>

      {/* Lessons List */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">Leçons</h2>
        {course.lessons.map((lesson, index) => (
          <Card key={lesson.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">
                    {index + 1}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{lesson.title}</CardTitle>
                    <CardDescription>
                      {lesson.youtube_url ? 'Vidéo + Contenu' : 'Contenu textuel'}
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {lesson.quiz && (
                    <Link to={`/quiz/${lesson.quiz.id}`}>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Quiz
                      </Button>
                    </Link>
                  )}
                  <Link to={`/lesson/${lesson.id}`}>
                    <Button>
                      <Play className="mr-2 h-4 w-4" />
                      Commencer
                    </Button>
                  </Link>
                </div>
              </div>
            </CardHeader>
            {lesson.content && (
              <CardContent>
                <p className="text-gray-600 line-clamp-2">{lesson.content}</p>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}
