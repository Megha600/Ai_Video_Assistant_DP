'use client'

import { useState } from 'react'
import { useFormStatus } from 'react-dom'

type Props = {
  children: React.ReactNode
  variant?: 'primary' | 'secondary'
  formAction?: (formData: FormData) => void | Promise<void>
}

export function SubmitButton({
  children,
  variant = 'primary',
  formAction,
}: Props) {
  // `pending` is true for the whole form while it submits.
  // `clicked` remembers whether THIS button was the one pressed,
  // so only that button shows the spinner.
  const { pending } = useFormStatus()
  const [clicked, setClicked] = useState(false)

  // Submission finished: forget which button was pressed
  if (!pending && clicked) setClicked(false)

  return (
    <button
      type="submit"
      formAction={formAction}
      disabled={pending}
      data-busy={pending && clicked ? '' : undefined}
      onClick={() => setClicked(true)}
      className={`btn btn-${variant}`}
    >
      {children}
    </button>
  )
}