import Link from 'next/link'
import { AuthShell } from '@/components/auth-shell'
import { FormMessages } from '@/components/form-messages'
import { SubmitButton } from '@/components/submit-button'
import { requestPasswordReset } from '../login/actions'

export const metadata = { title: 'Reset password' }

export default function ForgotPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>
}) {
  return (
    <AuthShell>
      <div className="form-wrap">
        <h1 className="form-title">Reset your password</h1>
        <p className="form-sub">
          Enter your email and we’ll send you a link to choose a new password.
        </p>

        <FormMessages searchParams={searchParams} />

        <form action={requestPasswordReset} className="form">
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

          <SubmitButton>Send reset link</SubmitButton>

          <Link href="/login" className="text-link">
            Back to log in
          </Link>
        </form>
      </div>
    </AuthShell>
  )
}
