import Link from 'next/link'
import SiteLayout from '@/components/SiteLayout'
import styles from '@/styles/Site.module.css'

const experience = [
  { company: 'CIRCANA', role: 'Senior Data Operation Analyst', date: 'October 2026 — Present', description: 'Part of the Item Coding team. Supporting CPG product data coding and maintenance, brand and manufacturer identification, data audits and validation, Fusion category maintenance, IRIS investigation and large scale data quality projects.' },
  { company: 'SUN KING', role: 'Programs Optimisation Analyst', date: 'May 2025 — April 2026', description: 'Built Python and SQL automations, developed Looker dashboards, optimised SQL, troubleshot CRM issues and improved data integrity and workflows.' },
  { company: 'ADVANCE ON POINT SOLUTIONS', role: 'Data Analyst Intern', date: 'February 2024 — March 2025', description: 'Worked on data verification, reconciliation, transactional auditing, root cause analysis and reporting integrity.' },
  { company: 'PUBLIC & ENVIRONMENTAL ECONOMICS RESEARCH CENTRE', role: 'Junior Research Assistant', date: 'February 2023 — September 2023', description: 'Supported quantitative research using economic indicators and public datasets to examine econometric relationships and macroeconomic trends.' },
]
const skills = [
  ['Data & Query', 'SQL · PostgreSQL · MySQL · ETL · Data validation · Reconciliation'],
  ['Programming', 'Python · Pandas · NumPy · R · Workflow automation'],
  ['Visualisation', 'Power BI · Tableau · Looker Studio · Dashboard development'],
  ['Statistics', 'Stata · EViews · Quantitative research · Predictive modelling'],
  ['Productivity', 'Advanced Excel · Power Query · Reporting'],
]
export default function Home() {
  return <SiteLayout active="Home">
    <main>
      <section className={`${styles.hero} ${styles.wrap}`} id="home">
        <div className={styles.heroArt} aria-label="Mpho Makaringe monogram artwork"><div className={styles.artHalo}><div className={styles.artPortrait}><span>MP</span></div></div><div className={styles.artCaption}>DATA · PATTERNS · PEOPLE</div><div className={styles.artOrbit}>M P H O&nbsp; M A K A R I N G E</div></div>
        <div className={styles.heroCopy}><p className={styles.eyebrow}><span /> DATA ANALYST</p><h1>Data, Economics &amp; The Patterns Behind Them.</h1><p className={styles.lead}>Finding patterns in data. Understanding what drives the economy.</p><p className={styles.bodyLead}>I enjoy working with data, finding patterns, solving problems and understanding the stories behind the numbers. My background in Economics and Data Analytics has shaped my interest in quantitative research, machine learning and the use of predictive models to understand economic trends.</p><div className={styles.heroActions}><a className={styles.primaryButton} href="#experience">Explore my work <span>↘</span></a><a className={styles.textButton} href="mailto:hello@mphomakaringe.com">Get in touch <span>↗</span></a></div><div className={styles.heroMeta}>ECONOMICS <span>·</span> ANALYTICS <span>·</span> RESEARCH</div></div>
        <a className={styles.askButton} href="#ask-mpho" onClick={event => { event.preventDefault(); document.dispatchEvent(new Event('open-econova')) }}><span>ASK MPHO AI</span><b>↗</b></a>
      </section>
      <section className={styles.introBand}><div className={styles.wrap}><span className={styles.sectionIndex}>01 / APPROACH</span><p>Numbers are part of a bigger story.<br /><em>I like to find what connects them.</em></p><span className={styles.bandMark}>MP</span></div></section>
      <section className={`${styles.section} ${styles.wrap}`} id="experience"><div className={styles.sectionHead}><div><span className={styles.sectionIndex}>02 / EXPERIENCE</span><h2>Work shaped by<br /><em>curiosity and care.</em></h2></div><p>Across research, operations and analytics, I focus on reliable data and the questions it can help answer.</p></div><div className={styles.timeline}>{experience.map((job, index) => <article className={styles.job} key={job.company}><div className={styles.jobIndex}>0{index + 1}</div><div><h3>{job.role}</h3><p className={styles.company}>{job.company}</p><p className={styles.jobDescription}>{job.description}</p></div><time>{job.date}</time></article>)}</div></section>
      <section className={styles.skillsSection} id="skills"><div className={`${styles.wrap} ${styles.sectionHead}`}><div><span className={styles.sectionIndex}>03 / TOOLKIT</span><h2>Tools for thoughtful<br /><em>analysis.</em></h2></div><p>A practical set of tools for shaping, checking and communicating data.</p></div><div className={`${styles.wrap} ${styles.skillsGrid}`}>{skills.map(([title, list], index) => <article className={styles.skillCard} key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{list}</p></article>)}</div></section>
      <section className={`${styles.education} ${styles.wrap}`}><span className={styles.sectionIndex}>04 / EDUCATION</span><div className={styles.educationGrid}><article><p className={styles.company}>UNIVERSITY OF JOHANNESBURG · 2023</p><h3>BCom Honours in Economics</h3><p>Research: The Relationship Between International Trade and Economic Growth in Sub-Saharan African Countries. Quantitative research involving econometric analysis.</p></article><article><p className={styles.company}>UNIVERSITY OF LIMPOPO · 2022</p><h3>BCom in Economics</h3><p>A foundation in economic theory, policy and analysis.</p></article></div></section>
      <section className={styles.contactBand}><div className={styles.wrap}><span className={styles.sectionIndex}>05 / NEXT CONVERSATION</span><h2>Curious about the<br /><em>story in the data?</em></h2><a href="https://www.linkedin.com/in/mpho-makaringe-7a6127242/" target="_blank" rel="noreferrer">Let&apos;s talk <span>↗</span></a></div></section>
      <div className={styles.wrap}><Link className={styles.smallRoute} href="/products">Products <span>→</span></Link></div>
    </main>
  </SiteLayout>
}
