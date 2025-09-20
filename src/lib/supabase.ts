import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Database types (will be generated from your schema)
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          first_name: string | null
          last_name: string | null
          date_of_birth: string | null
          gender: string | null
          phone: string | null
          health_card_number: string | null
          version_code: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          first_name?: string | null
          last_name?: string | null
          date_of_birth?: string | null
          gender?: string | null
          phone?: string | null
          health_card_number?: string | null
          version_code?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          first_name?: string | null
          last_name?: string | null
          date_of_birth?: string | null
          gender?: string | null
          phone?: string | null
          health_card_number?: string | null
          version_code?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      intake_forms: {
        Row: {
          id: string
          user_id: string
          form_data: any
          status: 'draft' | 'submitted' | 'reviewed'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          form_data: any
          status?: 'draft' | 'submitted' | 'reviewed'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          form_data?: any
          status?: 'draft' | 'submitted' | 'reviewed'
          created_at?: string
          updated_at?: string
        }
      }
      screening_results: {
        Row: {
          id: string
          user_id: string
          screening_type: 'adhd' | 'depression' | 'anxiety' | 'addiction' | 'general'
          results: any
          score: number | null
          recommendations: string[] | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          screening_type: 'adhd' | 'depression' | 'anxiety' | 'addiction' | 'general'
          results: any
          score?: number | null
          recommendations?: string[] | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          screening_type?: 'adhd' | 'depression' | 'anxiety' | 'addiction' | 'general'
          results?: any
          score?: number | null
          recommendations?: string[] | null
          created_at?: string
        }
      }
      appointments: {
        Row: {
          id: string
          user_id: string
          provider_id: string | null
          appointment_type: 'consultation' | 'therapy' | 'medication_review' | 'follow_up'
          scheduled_at: string
          duration_minutes: number
          status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no_show'
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          provider_id?: string | null
          appointment_type: 'consultation' | 'therapy' | 'medication_review' | 'follow_up'
          scheduled_at: string
          duration_minutes: number
          status?: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no_show'
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          provider_id?: string | null
          appointment_type?: 'consultation' | 'therapy' | 'medication_review' | 'follow_up'
          scheduled_at?: string
          duration_minutes?: number
          status?: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no_show'
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      blog_posts: {
        Row: {
          id: number
          title: string
          content: string
          excerpt: string
          author: string
          date: string
          read_time: string
          image: string
          category: string
          published: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          title: string
          content: string
          excerpt: string
          author: string
          date: string
          read_time: string
          image: string
          category: string
          published?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          title?: string
          content?: string
          excerpt?: string
          author?: string
          date?: string
          read_time?: string
          image?: string
          category?: string
          published?: boolean
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}