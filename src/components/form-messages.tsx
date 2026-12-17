import { Suspense } from 'react'

type Params = Promise<{ error?: string; message?: string }>

async function Messages({ searchParams }: { searchParams: Params }) {
  const { error, message } = await searchParams

  return (
    <>
      {error && (
        <p className="msg msg-error" role="alert">
          {error}
        </p>
      )}
      {message && (
        <p className="msg msg-ok" role="status">
          {message}
        </p>
      )}
    </>
  )
}

// Reading searchParams must sit inside Suspense in this project,
// so every page uses this wrapper instead of awaiting it directly.
export function FormMessages({ searchParams }: { searchParams: Params }) {
  return (
    <Suspense fallback={null}>
      <Messages searchParams={searchParams} />
    </Suspense>
  )
}
