import { ReactNode } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { Link } from 'react-router-dom'
import { Button } from '../ui/button'
import { BookOpen, Users, BarChart, LogOut } from 'lucide-react'

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  const { user, signOut } = useAuth()

  if (!user) return null

  const isAdmin = user.role === 'admin'

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-md min-h-screen">
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-800">LearnApp</h1>
            <p className="text-sm text-gray-600 mt-1">
              {user.full_name} ({user.role === 'admin' ? 'Admin' : 'Étudiant'})
            </p>
          </div>
          
          <nav className="mt-6">
            <div className="px-6">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Menu
              </h3>
              <div className="mt-3 space-y-1">
                <Link
                  to={`/${user.role}`}
                  className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100"
                >
                  <BarChart className="mr-3 h-4 w-4" />
                  Dashboard
                </Link>
                
                <Link
                  to="/courses"
                  className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100"
                >
                  <BookOpen className="mr-3 h-4 w-4" />
                  Cours
                </Link>
                
                {isAdmin && (
                  <Link
                    to="/students"
                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100"
                  >
                    <Users className="mr-3 h-4 w-4" />
                    Étudiants
                  </Link>
                )}
              </div>
            </div>
          </nav>
          
          <div className="absolute bottom-0 w-64 p-6">
            <Button
              onClick={handleSignOut}
              variant="outline"
              className="w-full"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Déconnexion
            </Button>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1">
          <main className="p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
