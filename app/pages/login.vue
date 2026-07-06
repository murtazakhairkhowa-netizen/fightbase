<template>
  <section class="page auth-page">
    <div class="auth-card">
      <p class="eyebrow">FightBase</p>
      <h1>Welcome back</h1>
      <p class="lead">Sign in or create an account with your email.</p>

      <form class="auth-form" @submit.prevent="handleAuth">
        <label>
          Email
          <input v-model="email" type="email" placeholder="you@example.com" required />
        </label>

        <label>
          Password
          <input v-model="password" type="password" placeholder="Enter your password" required />
        </label>

        <div class="actions">
          <button class="btn btn-dark" type="submit">
            {{ isSignUp ? 'Create account' : 'Sign in' }}
          </button>
          <button class="btn btn-light" type="button" @click="toggleMode">
            {{ isSignUp ? 'Already have an account?' : 'Need an account?' }}
          </button>
        </div>
      </form>

      <p v-if="message" class="message">{{ message }}</p>
      <p v-if="configError" class="message error">{{ configError }}</p>

      <div v-if="user" class="signed-in-box">
        <p>Signed in as <strong>{{ user.email }}</strong></p>
        <button class="btn btn-light" type="button" @click="signOut">Sign out</button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const supabase = useNuxtApp().$supabase as any
const authState = useState<any>('supabase-auth-state', () => ({ user: null, loading: true }))
const configError = useState<string | null>('supabase-config-error', () => null)

const email = ref('')
const password = ref('')
const isSignUp = ref(false)
const message = ref('')

const user = computed(() => authState.value.user)

async function handleAuth() {
  message.value = ''

  if (!email.value || !password.value) {
    message.value = 'Please enter both your email and password.'
    return
  }

  try {
    if (isSignUp.value) {
      const { error } = await supabase.auth.signUp({ email: email.value, password: password.value })
      if (error) throw error
      message.value = 'Account created. Please check your email for confirmation.'
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email: email.value, password: password.value })
      if (error) throw error
      message.value = 'Signed in successfully.'
    }
  } catch (error: any) {
    message.value = error.message || 'Authentication failed.'
  }
}

async function signOut() {
  await supabase.auth.signOut()
  message.value = 'Signed out successfully.'
}

function toggleMode() {
  isSignUp.value = !isSignUp.value
  message.value = ''
}
</script>

<style scoped>
.auth-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 70vh;
}

.auth-card {
  width: min(100%, 480px);
  padding: 2rem;
  border-radius: 20px;
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.14);
  box-shadow: 0 20px 45px rgba(0,0,0,0.25);
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  margin-top: 1rem;
}

label {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  font-weight: 600;
}

input {
  padding: 0.8rem 0.9rem;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  font-size: 1rem;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 0.3rem;
}

.message {
  margin-top: 1rem;
  color: #fef3c7;
}

.message.error {
  color: #fda4af;
}

.signed-in-box {
  margin-top: 1rem;
  padding: 0.9rem;
  border-radius: 12px;
  background: rgba(255,255,255,0.08);
}
</style>
