import { createClient } from '@supabase/supabase-js'

// Provide your Supabase URL and ANON KEY via environment variables or replace the placeholders below for local testing.
const SUPABASE_URL = process.env.SUPABASE_URL || process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://your-project.supabase.co'
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'public-anon-key'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

export default supabase
