import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Result } from '../../types'
import { Users, BookOpen, Trophy, Plus } from 'lucide-react'

interface ResultWithDetails extends Result {
  profiles: { full_name: string }
  quizzes: { title: string }
}

export function AdminDashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalCourses: 0,
    totalResults: 0
  })
  const [recentResults, setRecentResults] = useState<ResultWithDetails[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
    fetchRecentResults()
  }, [])

  const fetchStats = async () => {
    try {
      const { data: students } = await supabase
        .from('profiles')
        .select('id')
        .eq('role', 'student')
      
      const { data: courses } = await supabase
        .from('courses')
        .select('id')
      
      const { data: results } = await supabase
        .from('results')
        .select('id')

      setStats({
        totalStudents: students?.length || 0,
        totalCourses: courses?.length || 0,
        totalResults: results?.length || 0
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const fetchRecentResults = async () => {
    try {
      const { data, error } = await supabase
        .from('results')
        .select(`
          *,
          profiles!inner(full_name),
          quizzes!inner(title)
        `)
        .order('created_at', { ascending: false })
        .limit(5)

      if (error) throw error
      setRecentResults(data || [])
    } catch (error) {
      console.error('Error fetching recent results:', error)
    } finally {
      setLoading(false)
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
        <h1 className="text-3xl font-bold text-gray-900">Tableau de bord Admin</h1>
        <p className="text-gray-600">Gérez votre plateforme d'apprentissage</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Étudiants</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalStudents}</div>
            <p className="text-xs text-muted-foreground">
              Inscrits sur la plateforme
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cours</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCourses}</div>
            <p className="text-xs text-muted-foreground">
              Cours disponibles
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Quiz complétés</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalResults}</div>
            <p className="text-xs text-muted-foreground">
              Total des résultats
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Button 
          className="h-20 flex-col space-y-2"
          onClick={() => navigate('/admin/create-course')}
        >
          <Plus className="h-6 w-6" />
          <span>Nouveau cours</span>
        </Button>
        <Button 
          variant="outline" 
          className="h-20 flex-col space-y-2"
          onClick={() => navigate('/admin/create-lesson')}
        >
          <Plus className="h-6 w-6" />
          <span>Nouvelle leçon</span>
        </Button>
        <Button 
          variant="outline" 
          className="h-20 flex-col space-y-2"
          onClick={() => navigate('/admin/create-quiz')}
        >
          <Plus className="h-6 w-6" />
          <span>Nouveau quiz</span>
        </Button>
        <Button 
          variant="outline" 
          className="h-20 flex-col space-y-2"
          onClick={() => navigate('/admin/students')}
        >
          <Users className="h-6 w-6" />
          <span>Gérer les étudiants</span>
        </Button>
      </div>

      {/* Recent Results */}
      <Card>
        <CardHeader>
          <CardTitle>Résultats récents</CardTitle>
          <CardDescription>
            Les derniers quiz complétés par les étudiants
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentResults.length === 0 ? (
              <p className="text-gray-500 text-center py-4">
                Aucun résultat pour le moment
              </p>
            ) : (
              recentResults.map((result) => (
                <div key={result.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{result.quizzes?.title}</p>
                    <p className="text-sm text-gray-600">
                      {result.profiles?.full_name} • {new Date(result.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-bold ${
                      result.score >= 80 ? 'text-green-600' : 
                      result.score >= 60 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {result.score}%
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
