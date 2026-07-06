import { createClient } from '@supabase/supabase-js'

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig()
  const supabaseUrl = config.public.supabaseUrl || process.env.NUXT_PUBLIC_SUPABASE_URL || ''
  const supabaseAnonKey = config.public.supabaseAnonKey || process.env.NUXT_PUBLIC_SUPABASE_ANON_KEY || ''

  const configError = useState<string | null>('supabase-config-error', () => null)

  if (!supabaseUrl || !supabaseAnonKey) {
    configError.value = 'Add your Supabase URL and anon key to the runtime config before signing in.'
    return
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  })

  const authState = useState('supabase-auth-state', () => ({
    user: null as any,
    loading: true,
  }))

  supabase.auth.getSession().then(({ data }) => {
    authState.value.user = data.session?.user ?? null
    authState.value.loading = false
  })

  supabase.auth.onAuthStateChange((_event, session) => {
    authState.value.user = session?.user ?? null
    authState.value.loading = false
  })

  nuxtApp.provide('supabase', supabase)
})
