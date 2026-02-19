import { createClient } from '@supabase/supabase-js'

const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL || 'https://lboxtpvglivfbfihmems.supabase.co'
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxib3h0cHZnbGl2ZmJmaWhtZW1zIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzMTk5NTgsImV4cCI6MjA4Njg5NTk1OH0.aMx81Ws6WkfMxQcnfSXvyi6RbHbsHqJ_OCiNME6TPEk'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
