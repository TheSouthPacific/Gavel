import { Outlet } from 'react-router-dom';

export function Login() {
  return (
    <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-md border border-border-subtle">
      <div className="mb-6 text-center">
        <h1 className="text-3xl text-text-main font-bold">Gavel</h1>
        <p className="text-sm text-text-main">Welcome back, come on in!</p>
      </div>
      <div className="">
        <label htmlFor="username">Username</label>
        <input className="" type="text" placeholder="Please enter your username" name="username" required/>
        <label htmlFor="password">Password</label>
        <input type="text" placeholder="Please enter your password" name="password" required/>
        <button type="submit">Login</button>
      </div>
      <Outlet />
    </div>
  )
}