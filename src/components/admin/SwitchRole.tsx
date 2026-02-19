import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../hooks/useAuth'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { RefreshCw } from 'lucide-react'

export function SwitchRole() {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const switchRole = async () => {
    if (!user) return

    setLoading(true)
    try {
      const newRole = user.role === 'admin' ? 'student' : 'admin'
      
      const { error } = await supabase
        .from('profiles')
        .update({ role: newRole })
        .eq('id', user.id)

      if (error) {
        setMessage(error.message)
      } else {
        setMessage(`Rôle changé en ${newRole} ! Rafraîchissez la page.`)
        setTimeout(() => window.location.reload(), 2000)
      }
    } catch (error: any) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="max-w-md mx-auto mt-8">
      <CardHeader>
        <CardTitle className="text-center">Changer de rôle</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <p className="text-sm text-gray-600">
            Actuellement : <span className="font-bold">{user?.role}</span>
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Vous pouvez tester les deux rôles avec le même email
          </p>
        </div>

        <Button 
          onClick={switchRole}
          disabled={loading}
          className="w-full"
        >
          {loading ? (
            <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <RefreshCw className="mr-2 h-4 w-4" />
          )}
          Passer en {user?.role === 'admin' ? 'étudiant' : 'admin'}
        </Button>

        {message && (
          <div className={`text-sm p-3 rounded-md text-center ${
            message.includes('changé') 
              ? 'bg-green-50 text-green-700' 
              : 'bg-red-50 text-red-700'
          }`}>
            {message}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
