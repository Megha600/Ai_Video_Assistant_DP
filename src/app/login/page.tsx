import Link from 'next/link'
import { AuthShell } from '@/components/auth-shell'
import { FormMessages } from '@/components/form-messages'
import { SubmitButton } from '@/components/submit-button'
import { login, signup } from './actions'

export const metadata = { title: 'Log in' }

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>
}) {
  return (
    <AuthShell story>
      <div className="form-wrap">
        <h1 className="form-title">Sign in to your meetings</h1>
        <p className="form-sub">
          New here? Enter an email and password, then choose Create account.
        </p>

        <FormMessages searchParams={searchParams} />

        <form className="form">
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="input"
            />
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              minLength={8}
              aria-describedby="password-hint"
              className="input"
            />
            <p id="password-hint" className="hint">
              At least 8 characters.
            </p>
          </div>

          <div className="actions">
                      <div className="actions">
            <SubmitButton formAction={login}>Log in</SubmitButton>
            <SubmitButton variant="secondary" formAction={signup}>
              Create account
            </SubmitButton>
          </div>
          </div>

          <Link href="/forgot-password" className="text-link">
            Forgot password?
          </Link>
        </form>
      </div>
    </AuthShell>
  )
}
