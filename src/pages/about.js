import { motion } from 'framer-motion'
import SiteLayout from '@/components/SiteLayout'
import styles from '@/styles/Site.module.css'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
const skills = [
  ['Data & Query', 'SQL · PostgreSQL · MySQL · ETL · Data validation · Reconciliation'],
  ['Programming', 'Python · Pandas · NumPy · R · Workflow automation'],
  ['Visualisation', 'Power BI · Tableau · Looker Studio · Dashboard development'],
  ['Statistics', 'Stata · EViews · Quantitative research · Predictive modelling'],
  ['Productivity', 'Advanced Excel · Power Query · Reporting'],
]
const experience = [
  { company: 'CIRCANA', role: 'Senior Data Operation Analyst', date: 'October 2026 — Present', description: 'Part of the Item Coding team. Supporting CPG product data coding and maintenance, brand and manufacturer identification, data audits and validation, Fusion category maintenance, IRIS investigation and large scale data quality projects.' },
  { company: 'SUN KING', role: 'Programs Optimisation Analyst', date: 'May 2025 — April 2026', description: 'Built Python and SQL automations, developed Looker dashboards, optimised SQL, troubleshot CRM issues and improved data integrity and workflows.' },
  { company: 'ADVANCE ON POINT SOLUTIONS', role: 'Data Analyst Intern', date: 'February 2024 — March 2025', description: 'Worked on data verification, reconciliation, transactional auditing, root cause analysis and reporting integrity.' },
  { company: 'PUBLIC & ENVIRONMENTAL ECONOMICS RESEARCH CENTRE', role: 'Junior Research Assistant', date: 'February 2023 — September 2023', description: 'Supported quantitative research using economic indicators and public datasets to examine econometric relationships and macroeconomic trends.' },
]

export default function About() {
  return <SiteLayout active="About" title="About | Mpho Makaringe">
    <main>
      <motion.h1 className={styles.pageTitle} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.65 }}>An Interest In Data.<br />A Foundation In Economics.</motion.h1>
      <section className={`${styles.aboutGrid} ${styles.wrap}`}>
        <motion.div className={styles.bio} initial={{ x: -50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2>Biography</h2>
          <p>My interest in data comes from wanting to understand why things happen, not just what the numbers show.</p>
          <p>With an academic background in Economics and practical experience in data analytics, operations and quantitative research, I have developed an appreciation for the role accurate data plays in understanding complex problems.</p>
          <p>My professional experience has involved working with large datasets, investigating inconsistencies, developing automated workflows, building dashboards and improving the reliability of reporting systems.</p>
          <p>Economics has also shaped the way I approach analytical problems. I am particularly interested in economic behaviour, statistical modelling, machine learning and predictive analytics.</p>
          <p>I enjoy exploring how data can help explain economic trends, identify relationships and provide a better understanding of what may lie ahead.</p>
        </motion.div>
        <motion.div className={styles.aboutPhotoFrame} initial={{ y: 60, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <img className={styles.aboutPhoto} src={`${basePath}/images/mpho-about.png`} alt="Mpho Makaringe" />
        </motion.div>
        <motion.div className={styles.aboutFacts} initial={{ x: 50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div className={styles.aboutFact}><strong>2023</strong><span>BCom Honours<br />Economics</span></div>
          <div className={styles.aboutFact}><strong>2022</strong><span>BCom<br />Economics</span></div>
          <div className={styles.aboutFact}><strong>DATA</strong><span>Research · Analytics<br />Predictive Modelling</span></div>
        </motion.div>
      </section>
      <section className={`${styles.detailSection} ${styles.wrap}`}>
        <h2>Skills</h2>
        <div className={styles.skillGrid}>{skills.map(([name, list], index) => <motion.article className={styles.skillCard} key={name} initial={{ y: 25, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.06 }}><h3>{name}</h3><p>{list}</p></motion.article>)}</div>
      </section>
      <section className={`${styles.detailSection} ${styles.wrap}`}>
        <h2>Experience</h2>
        <div className={styles.experienceList}>{experience.map((job, index) => <motion.article className={styles.experienceCard} key={job.company} initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.06 }}><div><h3>{job.role} · {job.company}</h3><p className={styles.experienceDate}>{job.date}</p></div><p>{job.description}</p></motion.article>)}</div>
      </section>
      <section className={`${styles.detailSection} ${styles.wrap}`}>
        <h2>Education</h2>
        <div className={styles.educationList}>
          <article className={styles.educationCard}><h3>BCom Honours in Economics</h3><p className={styles.educationMeta}>University of Johannesburg · 2023</p><p>Research: The Relationship Between International Trade and Economic Growth in Sub-Saharan African Countries. Quantitative research involving econometric analysis.</p></article>
          <article className={styles.educationCard}><h3>BCom in Economics</h3><p className={styles.educationMeta}>University of Limpopo · 2022</p></article>
        </div>
      </section>
    </main>
  </SiteLayout>
}
