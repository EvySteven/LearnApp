export interface Profile {
  id: string
  full_name: string | null
  role: 'admin' | 'student'
}

export interface Course {
  id: string
  title: string
  description: string
  created_at: string
}

export interface Lesson {
  id: string
  course_id: string
  title: string
  youtube_url: string | null
  content: string | null
}

export interface Quiz {
  id: string
  lesson_id: string
  title: string
}

export interface Question {
  id: string
  quiz_id: string
  question_text: string
}

export interface Answer {
  id: string
  question_id: string
  answer_text: string
  is_correct: boolean
}

export interface Result {
  id: string
  user_id: string
  quiz_id: string
  score: number
  created_at: string
}

export interface QuizWithQuestions extends Quiz {
  questions: (Question & {
    answers: Answer[]
  })[]
}

export interface CourseWithLessons extends Course {
  lessons: (Lesson & {
    quiz: Quiz | null
  })[]
}

export interface UserProgress {
  course_id: string
  completed_lessons: number
  total_lessons: number
  progress_percentage: number
}
