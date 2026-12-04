import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/firebase';

export async function login(formData: FormData): Promise<void> {
  const rawUsername = formData.get('username');
  const password = formData.get('password');

  if (typeof rawUsername !== 'string' || typeof password !== 'string') {
    throw new Error('Username and password are required.');
  }

  const usernameOrEmail = rawUsername.trim();
  const email = usernameOrEmail.includes('@')
    ? usernameOrEmail
    : `${usernameOrEmail}@gavel-tsp.web.app`;
  await signInWithEmailAndPassword(auth, email, password);
}
