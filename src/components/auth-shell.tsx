import type { ReactNode } from 'react'
import { Logo, Waveform } from './brand'

// Two-column layout for login, forgot password and update password.
// `story` plays the waveform -> transcript -> action item sequence once.
// Only the login page uses it, so the animation isn't repeated on every page.
export function AuthShell({
  children,
  story = false,
}: {
  children: ReactNode
  story?: boolean
}) {
  return (
    <div className="auth">
      <aside className="hero">
        <Logo tone="light" />

        <div className="hero-body">
          <Waveform still={!story} />
          <p className="hero-title">Turn the recording into what happens next.</p>
          <p className="hero-sub">
            Upload a meeting. Get the transcript, a summary, and who owns each
            action.
          </p>

          {story && (
            <div className="transcript" aria-hidden="true">
              <p className="t-line t-line--a">
                <span className="t-who">Meera</span>
                Can we lock the launch for the 14th?
              </p>
              <p className="t-line t-line--b">
                <span className="t-who">Arjun</span>
                Yes.{' '}
                <mark className="mark">
                  I’ll send the final report by Friday.
                </mark>
              </p>
              <p className="t-chip">
                <span className="chip-label">Action item</span>
                Arjun sends the final report by Friday
              </p>
            </div>
          )}
        </div>
      </aside>

      <main className="panel">{children}</main>
    </div>
  )
}
