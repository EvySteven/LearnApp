import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { Profile } from '../types'

export function useAuth() {
  const [user, setUser] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let mounted = true
    
    const getSession = async () => {
      if (!mounted) return
      setLoading(true)
      try {
        const { data: { session } } = await supabase.auth.getSession()
          
        if (session?.user && mounted) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('id, full_name, role, created_at, updated_at')
            .eq('id', session.user.id)
            .single()
          
          if (mounted) setUser(profile)
        } else if (mounted) {
          setUser(null)
        }
      } catch (error) {
        console.error('Auth error:', error)
        if (mounted) setUser(null)
      } finally {
        if (mounted) setLoading(false)
      }
    }

    getSession()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        if (!mounted) return
        
        if (session?.user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('id, full_name, role, created_at, updated_at')
            .eq('id', session.user.id)
            .single()
          
          if (mounted) setUser(profile)
        } else if (mounted) {
          setUser(null)
        }
        setLoading(false)
      }
    )

    return () => {
      mounted = false
      subscription?.unsubscribe()
    }
  }, [])

  const signOut = async () => {
    await supabase.auth.signOut()
    setUser(null)
  }

  return { user, loading, signOut }
}
