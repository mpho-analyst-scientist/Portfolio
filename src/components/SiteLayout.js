import Head from 'next/head'
import Link from 'next/link'
import { useState } from 'react'
import ChatAssistant from './chat/ChatAssistant'
import styles from '@/styles/Site.module.css'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
const github = 'https://github.com/mpho-analyst-scientist'
const linkedin = 'https://www.linkedin.com/in/mpho-makaringe-7a6127242/'

export default function SiteLayout({ children, title = 'Mpho Makaringe | Data Analyst', active = 'Home' }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [['Home', '/'], ['About', '/about'], ['Projects', '/#experience'], ['Products', '/products']]
  return <>
    <Head>
      <title>{title}</title>
      <meta name="description" content="Mpho Makaringe — Data Analyst working across data analytics, economics and quantitative research." />
      <meta name="theme-color" content="#121212" />
      <link rel="icon" href={`${basePath}/favicon.svg`} type="image/svg+xml" />
    </Head>
    <header className={styles.header}>
      <button className={styles.menuButton} aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
      <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`} aria-label="Main navigation">
        <div className={styles.navLinks}>{links.map(([label, href]) => <Link key={label} href={href} onClick={() => setMenuOpen(false)} className={active === label ? styles.activeLink : ''}>{label}</Link>)}</div>
      </nav>
      <Link className={styles.brand} href="/" aria-label="Mpho Makaringe home"><span>MP</span></Link>
      <div className={styles.headerSocial}>
        <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
        <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
      </div>
    </header>
    {children}
    <footer className={styles.footer}><span>Mpho Makaringe © 2026</span><div><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={github} target="_blank" rel="noreferrer">GitHub ↗</a></div></footer>
    <ChatAssistant />
  </>
}
