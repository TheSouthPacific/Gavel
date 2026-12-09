import { useState, type FormEvent } from 'react';
import { FirebaseError } from 'firebase/app';
import { login } from '@/features/auth/login';
import { PrimaryButton } from '@/components/buttons/PrimaryButton';
import { SecondaryButton } from '@/components/buttons/SecondaryButton';
import { Field } from '@/components/fields/Field';

export function Login() {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleReset() {
    setUsername("");
    setPassword("");
    setErrorMessage("");
  }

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
      <form id="loginForm" onSubmit={handleSubmit} onReset={handleReset}>
        <Field placeholder="Please enter your username" name="username" id="username" required type="text" value={username} onChange={(e) => setUsername(e.target.value)} customStyling="mb-3 w-full" />
        <Field placeholder="Please enter your password" name="password" id="password" required type="password" value={password} onChange={(e) => setPassword(e.target.value)} customStyling="mt-3 mb-1.5 w-full" />
        {errorMessage && <p className="mt-3 text-sm text-red-700" role="alert">{errorMessage}</p>}
        <SecondaryButton text="Reset" form="loginForm" type="reset" customStyling="mt-1.5 float-left disabled:opacity-60" />
        <PrimaryButton text={submitting ? 'Signing in...' : 'Submit'} form="loginForm" type="submit" disabled={submitting} customStyling="mt-1.5 float-right disabled:opacity-60" />
      </form>
    </div>
  )
}