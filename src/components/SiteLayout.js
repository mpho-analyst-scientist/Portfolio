import Head from 'next/head'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import ChatAssistant from './chat/ChatAssistant'
import styles from '@/styles/Site.module.css'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
const github = 'https://github.com/mpho-analyst-scientist'
const linkedin = 'https://www.linkedin.com/in/mpho-makaringe-7a6127242/'

export default function SiteLayout({ children, title = 'Mpho Makaringe | Data Analyst', active = 'Home' }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [light, setLight] = useState(false)
  const links = [['Home', '/'], ['About', '/about'], ['Projects', '/projects'], ['Products', '/products']]

  useEffect(() => {
    const saved = window.localStorage.getItem('portfolio-theme')
    const useLight = saved === 'light'
    setLight(useLight)
    document.documentElement.dataset.theme = useLight ? 'light' : 'dark'
  }, [])

  function toggleTheme() {
    const next = !light
    setLight(next)
    document.documentElement.dataset.theme = next ? 'light' : 'dark'
    window.localStorage.setItem('portfolio-theme', next ? 'light' : 'dark')
  }

  return <>
    <Head>
      <title>{title}</title>
      <meta name="description" content="Mpho Makaringe — Data Analyst working across data analytics, economics and quantitative research." />
      <meta name="theme-color" content={light ? '#f5f5f5' : '#1b1b1b'} />
      <meta property="og:title" content="Mpho Makaringe | Data Analyst" />
      <meta property="og:description" content="Understanding data, exploring economics and predictive modelling." />
      <meta property="og:image" content={`${basePath}/images/mpho-avatar.png`} />
      <link rel="icon" href={`${basePath}/favicon.svg`} type="image/svg+xml" />
    </Head>
    <div className={light ? styles.lightTheme : undefined}>
      <header className={styles.header}>
        <button className={styles.menuButton} aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /><span /></button>
        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`} aria-label="Main navigation">
          <div className={styles.navLinks}>{links.map(([label, href]) => <Link key={label} href={href} onClick={() => setMenuOpen(false)} className={active === label ? styles.activeLink : ''}>{label}</Link>)}</div>
        </nav>
        <Link className={styles.brand} href="/" aria-label="Mpho Makaringe home">MP</Link>
        <div className={styles.headerSocial}>
          <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><img src={`${basePath}/images/svgs/logo-github.svg`} alt="" /></a>
          <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><img src={`${basePath}/images/svgs/linkedin.svg`} alt="" /></a>
          <button className={styles.themeButton} onClick={toggleTheme} aria-label={`Switch to ${light ? 'dark' : 'light'} theme`} title={`Switch to ${light ? 'dark' : 'light'} theme`}>
            <img src={`${basePath}/images/svgs/${light ? 'sunny-filled-loop-to-moon-filled-loop-transition.svg' : 'moon-filled-to-sunny-filled-loop-transition.svg'}`} alt="" />
          </button>
        </div>
      </header>
      {children}
      <footer className={styles.footer}><span>Mpho Makaringe © 2026</span><div className={styles.footerLinks}><a href={github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></div></footer>
    </div>
    <ChatAssistant />
  </>
}
