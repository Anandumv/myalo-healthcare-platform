import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

type ScreeningType = 'adhd' | 'depression' | 'anxiety' | 'addiction' | 'general'

export const useScreening = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const saveScreeningResult = async (
    screeningType: ScreeningType,
    results: any,
    score?: number,
    recommendations?: string[]
  ) => {
    if (!user) {
      setError('User not authenticated')
      return { error: 'User not authenticated' }
    }

    setLoading(true)
    setError(null)

    try {
      const { data, error } = await supabase
        .from('screening_results')
        .insert({
          user_id: user.id,
          screening_type: screeningType,
          results,
          score,
          recommendations
        })
        .select()
        .single()

      if (error) {
        setError(error.message)
        return { error: error.message }
      }

      return { data, error: null }
    } catch (err) {
      const errorMessage = 'Failed to save screening result'
      setError(errorMessage)
      return { error: errorMessage }
    } finally {
      setLoading(false)
    }
  }

  const getScreeningResults = async (screeningType?: ScreeningType) => {
    if (!user) {
      setError('User not authenticated')
      return { data: null, error: 'User not authenticated' }
    }

    setLoading(true)
    setError(null)

    try {
      let query = supabase
        .from('screening_results')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (screeningType) {
        query = query.eq('screening_type', screeningType)
      }

      const { data, error } = await query

      if (error) {
        setError(error.message)
        return { data: null, error: error.message }
      }

      return { data, error: null }
    } catch (err) {
      const errorMessage = 'Failed to fetch screening results'
      setError(errorMessage)
      return { data: null, error: errorMessage }
    } finally {
      setLoading(false)
    }
  }

  const getLatestScreeningResult = async (screeningType: ScreeningType) => {
    if (!user) {
      setError('User not authenticated')
      return { data: null, error: 'User not authenticated' }
    }

    setLoading(true)
    setError(null)

    try {
      const { data, error } = await supabase
        .from('screening_results')
        .select('*')
        .eq('user_id', user.id)
        .eq('screening_type', screeningType)
        .order('created_at', { ascending: false })
        .limit(1)
        .single()

      if (error && error.code !== 'PGRST116') { // PGRST116 = no rows returned
        setError(error.message)
        return { data: null, error: error.message }
      }

      return { data, error: null }
    } catch (err) {
      const errorMessage = 'Failed to fetch latest screening result'
      setError(errorMessage)
      return { data: null, error: errorMessage }
    } finally {
      setLoading(false)
    }
  }

  return {
    saveScreeningResult,
    getScreeningResults,
    getLatestScreeningResult,
    loading,
    error
  }
}