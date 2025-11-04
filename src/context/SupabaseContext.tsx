import React, { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

type UserProfile = any

type SupabaseContextType = {
  user: UserProfile | null
  loading: boolean
  signUp: (email: string, password: string, full_name?: string) => Promise<any>
  signIn: (email: string, password: string) => Promise<any>
  signOut: () => Promise<any>
  signInWithProvider: (provider: string) => Promise<any>
  fetchServices: () => Promise<any>
  createBooking: (booking: { service_id: string; date: string; time_slot: string }) => Promise<any>
  fetchBookings: () => Promise<any>
  cancelBooking: (bookingId: string) => Promise<any>
  isAdmin: boolean
  addService: (service: { name: string; description?: string; price: number; duration: number }) => Promise<any>
  updateService: (id: string, attrs: any) => Promise<any>
  deleteService: (id: string) => Promise<any>
  sendMagicLink: (email: string) => Promise<any>
}

const SupabaseContext = createContext<SupabaseContextType | undefined>(undefined)

export const useSupabase = () => {
  const ctx = useContext(SupabaseContext)
  if (!ctx) throw new Error('useSupabase must be used within SupabaseProvider')
  return ctx
}

export const SupabaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    let mounted = true

    const init = async () => {
      const {
        data: { session }
      } = await supabase.auth.getSession()

      if (!mounted) return

      if (session?.user) {
        // fetch profile
        const { data: profile } = await supabase.from('profiles').select('*').eq('id', session.user.id).single()
        setUser(profile || { id: session.user.id })
        setIsAdmin(profile?.role === 'admin')
      }

      setLoading(false)
    }

    init()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, _session) => {
      // when auth state changes, re-run init
      init()
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  const signUp = async (email: string, password: string, full_name?: string) => {
    // Pass full_name in user metadata so server-side trigger can create the profile
    // RLS may prevent client-side inserts into `profiles`, so avoid upserting from the client.
    try {
  const redirectTo = process.env.EXPO_PUBLIC_REDIRECT_URI || process.env.SUPABASE_REDIRECT_URI || ''
  const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name }, redirectTo } as any } as any)
      // Log the full response so we can debug server-side trigger/database errors
      if (error) {
        console.error('signUp error:', error)
        return { error }
      }

      console.log('signUp response data:', data)
      return { data, error }
    } catch (err) {
      console.error('signUp unexpected error:', err)
      return { error: { message: (err as any).message || String(err) } }
    }
  }

  const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    return { data, error }
  }

  const signOut = async () => {
    await supabase.auth.signOut()
    setUser(null)
  }

  const signInWithProvider = async (provider: string) => {
    try {
      const redirectTo = process.env.EXPO_PUBLIC_REDIRECT_URI || process.env.SUPABASE_REDIRECT_URI || ''
      const { data, error } = await supabase.auth.signInWithOAuth({ provider: provider as any, options: { redirectTo } as any } as any)
      if (error) {
        console.error('signInWithProvider error:', error)
        return { error }
      }
      return { data }
    } catch (err) {
      console.error('signInWithProvider unexpected error:', err)
      return { error: { message: (err as any).message || String(err) } }
    }
  }

  const fetchServices = async () => {
    const { data, error } = await supabase.from('services').select('*').order('name')
    return { data, error }
  }

  const createBooking = async ({ service_id, date, time_slot }: { service_id: string; date: string; time_slot: string }) => {
    // user must be signed in
    const {
      data: { session }
    } = await supabase.auth.getSession()
    if (!session?.user) return { error: { message: 'Not authenticated' } }

    const payload = {
      user_id: session.user.id,
      service_id,
      date,
      time_slot,
      status: 'confirmed'
    }

    const { data, error } = await supabase.from('bookings').insert(payload).select().single()
    return { data, error }
  }

  const fetchBookings = async () => {
    const {
      data: { session }
    } = await supabase.auth.getSession()
    if (!session?.user) return { data: null, error: { message: 'Not authenticated' } }

    const { data, error } = await supabase
      .from('bookings')
      .select('*, services(*)')
      .eq('user_id', session.user.id)
      .order('date', { ascending: false })

    return { data, error }
  }

  const sendMagicLink = async (email: string) => {
    // sends a magic link to the user's email (sign in with email link)
    try {
  const emailRedirectTo = process.env.EXPO_PUBLIC_REDIRECT_URI || process.env.SUPABASE_REDIRECT_URI || ''
  const { data, error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo } as any } as any)
      if (error) {
        console.error('sendMagicLink error:', error)
        return { error }
      }
      return { data }
    } catch (err) {
      console.error('sendMagicLink unexpected error:', err)
      return { error: { message: (err as any).message || String(err) } }
    }
  }

  const cancelBooking = async (bookingId: string) => {
    const { data, error } = await supabase.from('bookings').update({ status: 'cancelled' }).eq('id', bookingId).select().single()
    return { data, error }
  }

  const addService = async (service: { name: string; description?: string; price: number; duration: number }) => {
    const { data, error } = await supabase.from('services').insert(service).select().single()
    return { data, error }
  }

  const updateService = async (id: string, attrs: any) => {
    const { data, error } = await supabase.from('services').update(attrs).eq('id', id).select().single()
    return { data, error }
  }

  const deleteService = async (id: string) => {
    const { data, error } = await supabase.from('services').delete().eq('id', id).select().single()
    return { data, error }
  }

  return (
    <SupabaseContext.Provider
  value={{ user, loading, signUp, signIn, signOut, signInWithProvider, fetchServices, createBooking, fetchBookings, cancelBooking, isAdmin, addService, updateService, deleteService, sendMagicLink }}
    >
      {children}
    </SupabaseContext.Provider>
  )
}

export default SupabaseContext
