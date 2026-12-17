'use server'

import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export async function login(formData: FormData) {
  const supabase = await createClient()

  const { error } = await supabase.auth.signInWithPassword({
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  })

  if (error) redirect('/login?error=' + encodeURIComponent(error.message))

  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.signUp({
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  })

  // Email already has an account?
  const alreadyRegistered =
    error?.code === 'user_already_exists' ||
    error?.message?.toLowerCase().includes('already registered') ||
    (!error && data.user?.identities?.length === 0)

  if (alreadyRegistered) {
    redirect(
      '/login?error=' +
        encodeURIComponent(
          'This email is already registered. Please log in, or use "Forgot password?" if you don\'t remember your password.'
        )
    )
  }

  if (error) redirect('/login?error=' + encodeURIComponent(error.message))

  redirect(
    '/login?message=' +
      encodeURIComponent('Check your email to confirm your account')
  )
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}


export async function requestPasswordReset(formData: FormData) {
  const supabase = await createClient()
  const origin = (await headers()).get('origin')

  const { error } = await supabase.auth.resetPasswordForEmail(
    formData.get('email') as string,
    { redirectTo: `${origin}/auth/callback?next=/update-password` }
  )

  if (error) console.error('Password reset error:', error.message)

  // Same message whether or not the email exists, so nobody can
  // use this form to find out who has an account.
  redirect(
    '/forgot-password?message=' +
      encodeURIComponent('If an account exists for that email, a reset link is on its way.')
  )
}

export async function updatePassword(formData: FormData) {
  const supabase = await createClient()
  const password = formData.get('password') as string
  const confirm = formData.get('confirm') as string

  if (password !== confirm) {
    redirect('/update-password?error=' + encodeURIComponent('Passwords do not match'))
  }

  const { error } = await supabase.auth.updateUser({ password })

  if (error) redirect('/update-password?error=' + encodeURIComponent(error.message))

  redirect('/dashboard')
}