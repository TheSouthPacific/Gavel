import { useState, type FormEvent } from 'react';
import { FirebaseError } from 'firebase/app';
import { login } from '@/features/auth/login'

export function Login() {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setSubmitting(true);

    try {
      await login(new FormData(event.currentTarget));
    } catch (error: unknown) {
      console.error('Login failed:', error);

      if (error instanceof FirebaseError && error.code === 'auth/too-many-requests') {
        setErrorMessage('Too many attempts. Please wait a while and try again.');
      } else {
        setErrorMessage('Unable to sign in. Check your username and password, then try again.');
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-md border border-border-subtle">
      <div className="mb-6 text-center">
        <h1 className="text-3xl text-text-main font-bold">Gavel</h1>
        <p className="text-sm text-text-main">Welcome back, come on in!</p>
      </div>
      <form onSubmit={handleSubmit}>
        <input className="mb-3 border text-sm rounded-xl block w-full px-3 py-2.5 text-black placeholder:text-black" type="text" placeholder="Please enter your username or email" name="username" required/>
        <input className="mt-3 mb-1.5 border text-sm rounded-xl block w-full px-3 py-2.5 text-black placeholder:text-black" type="password" placeholder="Please enter your password" name="password" required/>
        {errorMessage && <p className="mt-3 text-sm text-red-700" role="alert">{errorMessage}</p>}
        <button type="submit" disabled={submitting} className="mt-1.5 float-right bg-primary rounded-xl box-border border border-transparent rounded-base text-sm px-4 py-2.5 text-white disabled:opacity-60">
          {submitting ? 'Signing in...' : 'Submit'}
        </button>
      </form>
    </div>
  )
}