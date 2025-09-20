import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

export const useIntakeForm = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const saveIntakeForm = async (formData: any, status: 'draft' | 'submitted' = 'draft') => {
    if (!user) {
      setError('User not authenticated')
      return { error: 'User not authenticated' }
    }

    setLoading(true)
    setError(null)

    try {
      const { data, error } = await supabase
        .from('intake_forms')
        .upsert({
          user_id: user.id,
          form_data: formData,
          status,
          updated_at: new Date().toISOString()
        })
        .select()
        .single()

      if (error) {
        setError(error.message)
        return { error: error.message }
      }

      return { data, error: null }
    } catch (err) {
      const errorMessage = 'Failed to save intake form'
      setError(errorMessage)
      return { error: errorMessage }
    } finally {
      setLoading(false)
    }
  }

  const getIntakeForm = async () => {
    if (!user) {
      setError('User not authenticated')
      return { data: null, error: 'User not authenticated' }
    }

    setLoading(true)
    setError(null)

    try {
      const { data, error } = await supabase
        .from('intake_forms')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .single()

      if (error && error.code !== 'PGRST116') { // PGRST116 = no rows returned
        setError(error.message)
        return { data: null, error: error.message }
      }

      return { data, error: null }
    } catch (err) {
      const errorMessage = 'Failed to fetch intake form'
      setError(errorMessage)
      return { data: null, error: errorMessage }
    } finally {
      setLoading(false)
    }
  }

  const submitIntakeForm = async (formData: any) => {
    return await saveIntakeForm(formData, 'submitted')
  }

  return {
    saveIntakeForm,
    getIntakeForm,
    submitIntakeForm,
    loading,
    error
  }
}