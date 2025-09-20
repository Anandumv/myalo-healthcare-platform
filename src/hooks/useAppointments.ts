import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

type AppointmentType = 'consultation' | 'therapy' | 'medication_review' | 'follow_up'
type AppointmentStatus = 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no_show'

export const useAppointments = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const createAppointment = async (
    appointmentType: AppointmentType,
    scheduledAt: string,
    durationMinutes: number = 60,
    notes?: string
  ) => {
    if (!user) {
      setError('User not authenticated')
      return { error: 'User not authenticated' }
    }

    setLoading(true)
    setError(null)

    try {
      const { data, error } = await supabase
        .from('appointments')
        .insert({
          user_id: user.id,
          appointment_type: appointmentType,
          scheduled_at: scheduledAt,
          duration_minutes: durationMinutes,
          notes
        })
        .select()
        .single()

      if (error) {
        setError(error.message)
        return { error: error.message }
      }

      return { data, error: null }
    } catch (err) {
      const errorMessage = 'Failed to create appointment'
      setError(errorMessage)
      return { error: errorMessage }
    } finally {
      setLoading(false)
    }
  }

  const getAppointments = async (status?: AppointmentStatus) => {
    if (!user) {
      setError('User not authenticated')
      return { data: null, error: 'User not authenticated' }
    }

    setLoading(true)
    setError(null)

    try {
      let query = supabase
        .from('appointments')
        .select(`
          *,
          provider:providers(
            id,
            user_id,
            specialization,
            bio
          )
        `)
        .eq('user_id', user.id)
        .order('scheduled_at', { ascending: true })

      if (status) {
        query = query.eq('status', status)
      }

      const { data, error } = await query

      if (error) {
        setError(error.message)
        return { data: null, error: error.message }
      }

      return { data, error: null }
    } catch (err) {
      const errorMessage = 'Failed to fetch appointments'
      setError(errorMessage)
      return { data: null, error: errorMessage }
    } finally {
      setLoading(false)
    }
  }

  const updateAppointment = async (
    appointmentId: string,
    updates: {
      appointment_type?: AppointmentType
      scheduled_at?: string
      duration_minutes?: number
      status?: AppointmentStatus
      notes?: string
    }
  ) => {
    if (!user) {
      setError('User not authenticated')
      return { error: 'User not authenticated' }
    }

    setLoading(true)
    setError(null)

    try {
      const { data, error } = await supabase
        .from('appointments')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('id', appointmentId)
        .eq('user_id', user.id) // Ensure user can only update their own appointments
        .select()
        .single()

      if (error) {
        setError(error.message)
        return { error: error.message }
      }

      return { data, error: null }
    } catch (err) {
      const errorMessage = 'Failed to update appointment'
      setError(errorMessage)
      return { error: errorMessage }
    } finally {
      setLoading(false)
    }
  }

  const cancelAppointment = async (appointmentId: string) => {
    return await updateAppointment(appointmentId, { status: 'cancelled' })
  }

  const getUpcomingAppointments = async () => {
    if (!user) {
      setError('User not authenticated')
      return { data: null, error: 'User not authenticated' }
    }

    setLoading(true)
    setError(null)

    try {
      const { data, error } = await supabase
        .from('appointments')
        .select(`
          *,
          provider:providers(
            id,
            user_id,
            specialization,
            bio
          )
        `)
        .eq('user_id', user.id)
        .gte('scheduled_at', new Date().toISOString())
        .in('status', ['scheduled', 'confirmed'])
        .order('scheduled_at', { ascending: true })

      if (error) {
        setError(error.message)
        return { data: null, error: error.message }
      }

      return { data, error: null }
    } catch (err) {
      const errorMessage = 'Failed to fetch upcoming appointments'
      setError(errorMessage)
      return { data: null, error: errorMessage }
    } finally {
      setLoading(false)
    }
  }

  return {
    createAppointment,
    getAppointments,
    updateAppointment,
    cancelAppointment,
    getUpcomingAppointments,
    loading,
    error
  }
}