import { AuthShell } from '@/components/auth-shell'
import { FormMessages } from '@/components/form-messages'
import { SubmitButton } from '@/components/submit-button'
import { updatePassword } from '../login/actions'

export const metadata = { title: 'New password' }

export default function UpdatePasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>
}) {
  return (
    <AuthShell>
      <div className="form-wrap">
        <h1 className="form-title">Choose a new password</h1>
        <p className="form-sub">
          Use at least 8 characters. You’ll go straight to your dashboard after
          saving.
        </p>

        <FormMessages searchParams={searchParams} />

        <form action={updatePassword} className="form">
          <div className="field">
            <label htmlFor="password">New password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              className="input"
            />
          </div>

          <div className="field">
            <label htmlFor="confirm">Confirm new password</label>
            <input
              id="confirm"
              name="confirm"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              className="input"
            />
          </div>

          <SubmitButton>Save new password</SubmitButton>
        </form>
      </div>
    </AuthShell>
  )
}
