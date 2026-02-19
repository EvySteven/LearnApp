import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Course, UserProgress } from '../../types'
import { BookOpen, Play, CheckCircle } from 'lucide-react'

export function StudentDashboard() {
  const [courses, setCourses] = useState<Course[]>([])
  const [progress, setProgress] = useState<UserProgress[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCourses()
    fetchProgress()
  }, [])

  const fetchCourses = async () => {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) console.error('Error fetching courses:', error)
    else setCourses(data || [])
    
    setLoading(false)
  }

  const fetchProgress = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data, error } = await supabase
      .from('results')
      .select('quiz_id, score')
      .eq('user_id', user.id)

    if (error) console.error('Error fetching progress:', error)
    else {
      // Calculate progress for each course
      const progressData = courses.map(course => {
        const courseResults = data?.filter(() => {
          // This would need to be enhanced to track course-level progress
          return true // Placeholder
        }) || []
        
        return {
          course_id: course.id,
          completed_lessons: courseResults.length,
          total_lessons: 0, // Would need to fetch lessons count
          progress_percentage: 0
        }
      })
      
      setProgress(progressData)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Tableau de bord</h1>
        <p className="text-gray-600">Bienvenue sur votre plateforme d'apprentissage</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cours disponibles</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{courses.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Leçons complétées</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {progress.reduce((acc, p) => acc + p.completed_lessons, 0)}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Progression moyenne</CardTitle>
            <Play className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {courses.length > 0 
                ? Math.round(progress.reduce((acc, p) => acc + p.progress_percentage, 0) / courses.length)
                : 0}%
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Courses List */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Cours disponibles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => {
            const courseProgress = progress.find(p => p.course_id === course.id)
            
            return (
              <Card key={course.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{course.title}</CardTitle>
                  <CardDescription>{course.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Progression</span>
                      <span>{courseProgress?.progress_percentage || 0}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${courseProgress?.progress_percentage || 0}%` }}
                      ></div>
                    </div>
                    <Link to={`/course/${course.id}`}>
                      <Button className="w-full">
                        <Play className="mr-2 h-4 w-4" />
                        Commencer
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
