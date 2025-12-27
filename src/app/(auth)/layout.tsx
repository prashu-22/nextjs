import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
     const navlinkdata = [
        { href: '/', label: 'Home' },
        { href: '/login', label: 'Login' },
        { href: '/forgot-password', label: 'Forgot Password' },
        // { href: '/about', label: 'About' },
        // { href: '/blog', label: 'Blog' },
        // { href: '/products', label: 'Products' },
    ];
  return (
    <div>
        {navlinkdata.map((link) => (
            <div key={link.href}>
                <Link href={link.href}>Go to {link.label} Page</Link>
            </div>
        ))}
      {children}
    </div>
  )
}