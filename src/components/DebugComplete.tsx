import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../hooks/useAuth'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'

export function DebugComplete() {
  const { user, loading } = useAuth()
  const [debugInfo, setDebugInfo] = useState<any>({})
  const [testResults, setTestResults] = useState<any>({})

  useEffect(() => {
    if (!loading && user) {
      runDebugTests()
    }
  }, [user, loading])

  const runDebugTests = async () => {
    const results: any = {}

    try {
      // Test 1: Vérifier l'utilisateur auth
      const { data: authUser } = await supabase.auth.getUser()
      results.authUser = authUser

      // Test 2: Vérifier le profil
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authUser.user?.id)
        .single()
      results.profile = profile
      results.profileError = profileError?.message

      // Test 3: Tenter de créer un profil étudiant
      const testProfile = {
        id: authUser.user?.id,
        full_name: 'Test Student',
        role: 'student'
      }
      const { data: insertProfile, error: insertProfileError } = await supabase
        .from('profiles')
        .insert(testProfile)
        .select()
        .single()
      results.insertProfileTest = { data: insertProfile, error: insertProfileError?.message }

      // Test 4: Tenter de créer un cours
      const testCourse = {
        title: 'DEBUG TEST COURSE',
        description: 'This is a test course for debugging'
      }
      const { data: insertCourse, error: insertCourseError } = await supabase
        .from('courses')
        .insert(testCourse)
        .select()
        .single()
      results.insertCourseTest = { data: insertCourse, error: insertCourseError?.message }

      // Test 5: Vérifier les politiques
      const { data: policies } = await supabase
        .rpc('get_policies_info') // Cette fonction n'existe pas encore
      results.policies = policies

    } catch (error: any) {
      results.globalError = error.message
    }

    setDebugInfo(results)
  }

  const testRegistration = async () => {
    try {
      // Test inscription étudiant
      const { data, error } = await supabase.auth.signUp({
        email: 'test@student.com',
        password: 'test123456',
        options: {
          data: {
            full_name: 'Test Student',
            role: 'student'
          }
        }
      })

      setTestResults({ registration: { data, error: error?.message } })
    } catch (error: any) {
      setTestResults({ registration: { error: error.message } })
    }
  }

  const testCourseCreation = async () => {
    try {
      const { data, error } = await supabase
        .from('courses')
        .insert({
          title: 'Manual Test Course',
          description: 'Created manually for testing'
        })
        .select()

      setTestResults({ courseCreation: { data, error: error?.message } })
    } catch (error: any) {
      setTestResults({ courseCreation: { error: error.message } })
    }
  }

  if (loading) {
    return <div className="p-6">Chargement...</div>
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">🔍 Debug Complet</h1>

      {/* Info Utilisateur */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>État Actuel</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <strong>Auth Loading:</strong> {loading ? 'Oui' : 'Non'}
            </div>
            <div>
              <strong>User ID:</strong> {user?.id || 'N/A'}
            </div>
            <div>
              <strong>User Role:</strong> {user?.role || 'N/A'}
            </div>
            <div>
              <strong>User Name:</strong> {user?.full_name || 'N/A'}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Debug Info */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Résultats des Tests</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="text-xs bg-gray-100 p-4 rounded overflow-auto max-h-96">
            {JSON.stringify(debugInfo, null, 2)}
          </pre>
        </CardContent>
      </Card>

      {/* Actions de Test */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Actions Manuelles</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <Button onClick={testRegistration}>
              Test Inscription Étudiant
            </Button>
            <Button onClick={testCourseCreation} variant="outline">
              Test Création Cours
            </Button>
            <Button onClick={runDebugTests} variant="secondary">
              Relancer Debug
            </Button>
          </div>
          
          {testResults.registration && (
            <div className="bg-blue-50 p-4 rounded">
              <strong>Résultat Inscription:</strong>
              <pre className="text-xs mt-2">
                {JSON.stringify(testResults.registration, null, 2)}
              </pre>
            </div>
          )}
          
          {testResults.courseCreation && (
            <div className="bg-green-50 p-4 rounded">
              <strong>Résultat Création Cours:</strong>
              <pre className="text-xs mt-2">
                {JSON.stringify(testResults.courseCreation, null, 2)}
              </pre>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <Card>
        <CardHeader>
          <CardTitle>Navigation Rapide</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button onClick={() => window.location.href = '/register'} className="w-full">
            Aller à l'inscription
          </Button>
          <Button onClick={() => window.location.href = '/admin/create-course'} variant="outline" className="w-full">
            Aller à la création de cours
          </Button>
          <Button onClick={() => window.location.href = '/admin'} variant="secondary" className="w-full">
            Dashboard Admin
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
