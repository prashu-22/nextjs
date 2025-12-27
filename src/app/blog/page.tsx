import Link from "next/link"

const Page = () => {
  return (
    <div>
      <Link href="/">Go to Home</Link>
      <h1><Link href="/blog/firstblog" replace>First Blog</Link></h1>
      <h1><Link href="/blog/secondblog">Second Blog</Link></h1>
      My Blog
    </div>
  )
}

export default Page
