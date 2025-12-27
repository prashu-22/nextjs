import Link from "next/link"

const page = () => {
  return (
    <div>
      <Link href="/counter">Go to Counter Page</Link>
      <Link href="/login">Go to Login Page</Link>
      <Link href="/register">Go to Register Page</Link>
      <Link href="/forgot-password">Go to Forgot Password Page</Link>
      <Link href = "/about">Go to About Page</Link>
      <Link href = "/blog">Go to Blog Page</Link>
      <Link href = "/products">Go to Product Page</Link>

      <h1>Home Page</h1>
      Welcome to the Home Page! Explore the counter
      may be later
    </div>
  )
}

export default page
