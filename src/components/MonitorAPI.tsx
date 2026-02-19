import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'

export function MonitorAPI() {
  const [apiCalls, setApiCalls] = useState(0)
  const [rateLimit, setRateLimit] = useState(false)

  useEffect(() => {
    const monitorAPI = () => {
      let count = 0
      
      // Intercepter les fetch
      const originalFetch = window.fetch
      window.fetch = async (...args) => {
        count++
        setApiCalls(count)
        
        const response = await originalFetch(...args)
        
        // Vérifier rate limit
        if (response.status === 429) {
          setRateLimit(true)
          setTimeout(() => setRateLimit(false), 60000) // Reset après 1 minute
        }
        
        return response
      }
    }

    monitorAPI()
  }, [])

  return (
    <div className="fixed top-4 right-4 z-50">
      <Card className="bg-white shadow-lg">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">API Monitor</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="text-xs space-y-1">
            <div>Calls: <span className="font-bold">{apiCalls}</span></div>
            <div>
              Status: 
              <span className={`font-bold ${rateLimit ? 'text-red-500' : 'text-green-500'}`}>
                {rateLimit ? 'RATE LIMITED' : 'OK'}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
