import SiteLayout from '@/components/SiteLayout'
import styles from '@/styles/Site.module.css'

export default function Products() { return <SiteLayout active="Products" title="Products | Mpho Makaringe"><main className={`${styles.wrap} ${styles.productsPage}`}><span className={styles.sectionIndex}>A PLACE FOR WHAT&apos;S NEXT</span><h1>Products<span className={styles.accent}>.</span></h1><p>This space is being prepared for future products.</p><div className={styles.emptyProduct}><span>MP</span><p>Something thoughtful will find its way here.</p></div></main></SiteLayout> }
