import { motion } from 'framer-motion'
import Link from 'next/link'
import SiteLayout from '@/components/SiteLayout'
import styles from '@/styles/Site.module.css'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

export default function Home() {
  function openChat() {
    document.dispatchEvent(new Event('open-econova'))
  }

  return <SiteLayout active="Home">
    <main className={`${styles.hero} ${styles.wrap}`}>
      <motion.div className={styles.heroArt} initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
        <img className={styles.heroAvatar} src={`${basePath}/images/mpho-avatar.png`} alt="Illustrated portrait of Mpho Makaringe" />
      </motion.div>
      <motion.div className={styles.heroCopy} initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
        <h1><span>Understanding Data.</span><span>Exploring Economics.</span><span>Predicting What Comes Next.</span></h1>
        <p>I enjoy working with data, finding patterns, solving problems and understanding the stories behind the numbers. My background in Economics and Data Analytics has shaped my interest in quantitative research, machine learning and predictive modelling.</p>
        <div className={styles.heroActions}>
          <a className={styles.resumeButton} href="https://www.linkedin.com/in/mpho-makaringe-7a6127242/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a className={styles.contactLink} href="https://www.linkedin.com/in/mpho-makaringe-7a6127242/" target="_blank" rel="noreferrer">Contact</a>
        </div>
      </motion.div>
      <motion.button className={styles.hireButton} aria-label="Ask ECONOVA" onClick={openChat} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 100, delay: 0.5 }}>
        <img src={`${basePath}/images/ask-econova-ring.svg`} alt="" />
        <span>ASK<br />ECONOVA</span>
      </motion.button>
      <Link className={styles.lightbulb} href="/about/" aria-label="Learn more about Mpho"><img src={`${basePath}/images/svgs/miscellaneous_icons_1.svg`} alt="" /></Link>
    </main>
  </SiteLayout>
}
