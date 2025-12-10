// components/Header.js
import Link from 'next/link'
import SocialIcons from './SocialIcons'

export default function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <Link href="/">Home</Link>
        <Link href="/portfolio">Portfolio</Link>
        <Link href="/contato">Get In Touch</Link>
      </nav>

      <Link href="/" className="logo">
        hello
      </Link>

      <SocialIcons />
    </header>
  )
}