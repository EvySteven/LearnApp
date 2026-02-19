import { Routes, Route, Navigate } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import { useAuth } from './hooks/useAuth'
import { Layout } from './components/layout/Layout'

// Lazy loading des composants lourds
const Login = lazy(() => import('./components/auth/Login').then(m => ({ default: m.Login })))
const Register = lazy(() => import('./components/auth/Register').then(m => ({ default: m.Register })))
const StudentDashboard = lazy(() => import('./components/student/StudentDashboard').then(m => ({ default: m.StudentDashboard })))
const AdminDashboard = lazy(() => import('./components/admin/AdminDashboard').then(m => ({ default: m.AdminDashboard })))
const CreateCourse = lazy(() => import('./components/admin/CreateCourse').then(m => ({ default: m.CreateCourse })))
const CreateLesson = lazy(() => import('./components/admin/CreateLesson').then(m => ({ default: m.CreateLesson })))
const CreateQuiz = lazy(() => import('./components/admin/CreateQuiz').then(m => ({ default: m.CreateQuiz })))
const ManageStudents = lazy(() => import('./components/admin/ManageStudents').then(m => ({ default: m.ManageStudents })))
const CoursePage = lazy(() => import('./components/student/CoursePage').then(m => ({ default: m.CoursePage })))
const QuizPage = lazy(() => import('./components/student/QuizPage').then(m => ({ default: m.QuizPage })))
const DebugAdmin = lazy(() => import('./components/admin/DebugAdmin').then(m => ({ default: m.DebugAdmin })))
const DebugComplete = lazy(() => import('./components/DebugComplete').then(m => ({ default: m.DebugComplete })))

// Composant de chargement simple
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
  </div>
)

function App() {
  const { user, loading } = useAuth()

  if (loading) {
    return <LoadingSpinner />
  }

  if (!user) {
    return (
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/test" element={<DebugComplete />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Suspense>
    )
  }

  return (
    <Layout>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<Navigate to={`/${user.role}`} replace />} />
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/create-course" element={<CreateCourse />} />
          <Route path="/admin/create-lesson" element={<CreateLesson />} />
          <Route path="/admin/create-quiz" element={<CreateQuiz />} />
          <Route path="/admin/students" element={<ManageStudents />} />
          <Route path="/admin/debug" element={<DebugAdmin />} />
          <Route path="/course/:id" element={<CoursePage />} />
          <Route path="/quiz/:id" element={<QuizPage />} />
          <Route path="*" element={<Navigate to={`/${user.role}`} replace />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}

export default App
