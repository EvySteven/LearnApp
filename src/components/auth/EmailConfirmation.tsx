import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Mail, RefreshCw } from 'lucide-react'

export function EmailConfirmation() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const resendConfirmation = async () => {
    if (!email) {
      setMessage('Veuillez entrer votre email')
      return
    }

    setLoading(true)
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: email,
      })

      if (error) {
        setMessage(error.message)
      } else {
        setMessage('Email de confirmation renvoyé ! Vérifiez votre boîte mail.')
      }
    } catch (error: any) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2">
            <Mail className="h-5 w-5" />
            Email non confirmé
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center text-sm text-gray-600">
            <p>Vous devez confirmer votre email avant de pouvoir vous connecter.</p>
            <p className="mt-2">Vérifiez votre boîte mail (y compris les spams).</p>
          </div>

          <div className="space-y-2">
            <input
              type="email"
              placeholder="Votre email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            
            <Button 
              onClick={resendConfirmation}
              disabled={loading || !email}
              className="w-full"
            >
              {loading ? (
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Mail className="mr-2 h-4 w-4" />
              )}
              Renvoyer l'email de confirmation
            </Button>
          </div>

          {message && (
            <div className={`text-sm p-3 rounded-md ${
              message.includes('renvoyé') 
                ? 'bg-green-50 text-green-700' 
                : 'bg-red-50 text-red-700'
            }`}>
              {message}
            </div>
          )}

          <div className="text-center">
            <Button 
              variant="outline" 
              onClick={() => window.location.href = '/login'}
            >
              Retour à la connexion
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
