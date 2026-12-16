import { motion } from 'framer-motion'
import SiteLayout from '@/components/SiteLayout'
import styles from '@/styles/Site.module.css'

export default function Projects() {
  return <SiteLayout active="Projects" title="Projects | Mpho Makaringe">
    <main className={`${styles.productPage} ${styles.wrap}`}>
      <motion.h1 className={styles.pageTitle} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.65 }}>Projects</motion.h1>
      <p className={styles.emptyMessage}>Projects will appear here as they are ready to share.</p>
    </main>
  </SiteLayout>
}
