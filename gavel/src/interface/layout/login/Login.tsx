export function Login() {
  return (
    <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-md border border-border-subtle">
      <div className="mb-6 text-center">
        <h1 className="text-3xl text-text-main font-bold">Gavel</h1>
        <p className="text-sm text-text-main">Welcome back, come on in!</p>
      </div>
      <div className="">
        <input className="mb-3 border text-sm rounded-xl block w-full px-3 py-2.5 text-black placeholder:text-black" type="text" placeholder="Please enter your username" name="username" required/>
        <input className="mt-3 mb-1.5 border text-sm rounded-xl block w-full px-3 py-2.5 text-black placeholder:text-black" type="text" placeholder="Please enter your password" name="password" required/>
        <button type="submit" className="mt-1.5 float-right bg-primary rounded-xl box-border border border-transparent rounded-base text-sm px-4 py-2.5 text-white">Submit</button>
      </div>
    </div>
  )
}