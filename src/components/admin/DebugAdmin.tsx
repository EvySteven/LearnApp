import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../hooks/useAuth'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'

export function DebugAdmin() {
  const { user } = useAuth()
  const [debugInfo, setDebugInfo] = useState<any>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const debug = async () => {
      try {
        // 1. Vérifier l'utilisateur courant
        const { data: { user: authUser } } = await supabase.auth.getUser()
        
        // 2. Vérifier le profil
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authUser?.id)
          .single()

        // 3. Tester une insertion simple
        const testCourse = {
          title: 'TEST DEBUG',
          description: 'Ceci est un test'
        }

        const { data: insertTest, error: insertError } = await supabase
          .from('courses')
          .insert(testCourse)
          .select()
          .single()

        setDebugInfo({
          authUser,
          profile,
          insertTest,
          insertError: insertError?.message,
          userId: authUser?.id,
          userRole: profile?.role,
          userEmail: authUser?.email
        })

      } catch (error: any) {
        setDebugInfo({ error: error.message })
      } finally {
        setLoading(false)
      }
    }

    debug()
  }, [])

  if (loading) {
    return <div>Chargement debug...</div>
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">🔍 Debug Admin</h1>
      
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Informations Utilisateur</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="text-xs bg-gray-100 p-4 rounded overflow-auto">
            {JSON.stringify(debugInfo, null, 2)}
          </pre>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Actions de Test</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button 
            onClick={async () => {
              const { data, error } = await supabase
                .from('courses')
                .insert({ title: 'Test Manuel', description: 'Test' })
                .select()
              console.log('Test insertion:', { data, error })
            }}
          >
            Tester insertion manuelle
          </Button>
          
          <Button 
            variant="outline"
            onClick={() => window.location.href = '/admin/create-course'}
          >
            Aller à la création de cours
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
