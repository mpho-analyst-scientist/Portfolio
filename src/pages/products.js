import { motion } from 'framer-motion'
import SiteLayout from '@/components/SiteLayout'
import styles from '@/styles/Site.module.css'

export default function Products() {
  return <SiteLayout active="Products" title="Products | Mpho Makaringe">
    <main className={`${styles.productPage} ${styles.wrap}`}>
      <motion.h1 className={styles.pageTitle} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.65 }}>Products</motion.h1>
      <p className={styles.emptyMessage}>A space for future products and tools.</p>
      <div className={styles.productMark} aria-hidden="true">MP</div>
    </main>
  </SiteLayout>
}
