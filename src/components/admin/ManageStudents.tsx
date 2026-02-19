import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { Button } from '../ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { ArrowLeft, Users, BookOpen, Trophy } from 'lucide-react'

export function ManageStudents() {
  const navigate = useNavigate()
  const [students, setStudents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchStudents()
  }, [])

  const fetchStudents = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('role', 'student')
        .order('created_at', { ascending: false })

      if (error) throw error

      // Récupérer les statistiques pour chaque étudiant
      const studentsWithStats = await Promise.all(
        (data || []).map(async (student) => {
          const { data: results } = await supabase
            .from('results')
            .select('score, quiz_id')
            .eq('user_id', student.id)

          return {
            ...student,
            totalQuizzes: results?.length || 0,
            averageScore: results && results.length > 0 
              ? Math.round(results.reduce((acc, r) => acc + r.score, 0) / results.length)
              : 0,
            uniqueQuizzes: results ? new Set(results.map(r => r.quiz_id)).size : 0
          }
        })
      )

      setStudents(studentsWithStats)
    } catch (error: any) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-6">
          <Button
            variant="outline"
            onClick={() => navigate('/admin')}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour au dashboard
          </Button>
          
          <h1 className="text-3xl font-bold text-gray-900">Gestion des étudiants</h1>
          <p className="text-gray-600 mt-2">
            Consultez la liste des étudiants et leurs progrès
          </p>
        </div>

        {error && (
          <div className="text-red-500 text-sm bg-red-50 p-3 rounded-md mb-6">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total étudiants</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{students.length}</div>
              <p className="text-xs text-muted-foreground">
                Inscrits sur la plateforme
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Quiz complétés</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {students.reduce((acc, s) => acc + s.totalQuizzes, 0)}
              </div>
              <p className="text-xs text-muted-foreground">
                Total des quiz complétés
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Score moyen</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {students.length > 0 
                  ? Math.round(students.reduce((acc, s) => acc + s.averageScore, 0) / students.length)
                  : 0}%
              </div>
              <p className="text-xs text-muted-foreground">
                Moyenne générale
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Liste des étudiants</CardTitle>
            <CardDescription>
              {students.length} étudiant{students.length > 1 ? 's' : ''} inscrit{students.length > 1 ? 's' : ''}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {students.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Users className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <p>Aucun étudiant inscrit pour le moment</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium">Étudiant</th>
                      <th className="text-left py-3 px-4 font-medium">Date d'inscription</th>
                      <th className="text-left py-3 px-4 font-medium">Quiz complétés</th>
                      <th className="text-left py-3 px-4 font-medium">Score moyen</th>
                      <th className="text-left py-3 px-4 font-medium">Cours suivis</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student) => (
                      <tr key={student.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div>
                            <div className="font-medium">{student.full_name}</div>
                            <div className="text-sm text-gray-500">Étudiant</div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-sm">
                          {formatDate(student.created_at)}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center">
                            <Trophy className="mr-2 h-4 w-4 text-yellow-500" />
                            {student.totalQuizzes}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            student.averageScore >= 80 
                              ? 'bg-green-100 text-green-800'
                              : student.averageScore >= 60
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {student.averageScore}%
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center">
                            <BookOpen className="mr-2 h-4 w-4 text-blue-500" />
                            {student.uniqueQuizzes}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
