import SiteLayout from '@/components/SiteLayout'
import styles from '@/styles/Site.module.css'

export default function Projects() {
  return <SiteLayout active="Projects" title="Projects | Mpho Makaringe">
    <main className={`${styles.productPage} ${styles.wrap}`}>
      <h1 className={styles.pageTitle}>Projects</h1>
      <p className={styles.emptyMessage}>Projects will appear here as they are ready to share.</p>
    </main>
  </SiteLayout>
}
