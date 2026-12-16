import { motion, useReducedMotion } from 'framer-motion'
import styles from '@/styles/Site.module.css'

const panels = [
  { name: 'primary', zIndex: 30, delay: 0 },
  { name: 'light', zIndex: 20, delay: 0.2 },
  { name: 'dark', zIndex: 10, delay: 0.4 },
]

const panelVariants = {
  initial: { x: '100%', width: '100%' },
  enter: (delay) => ({
    x: '0%',
    width: '0%',
    transition: { delay, duration: 0.8, ease: 'easeInOut' },
  }),
  exit: (delay) => ({
    x: '100%',
    width: '100%',
    transition: { delay: 0.4 - delay, duration: 0.8, ease: 'easeInOut' },
  }),
}

export default function TransitionEffect() {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) return null

  return <>
    {panels.map(({ name, zIndex, delay }) => <motion.div
      key={name}
      className={`${styles.transitionPanel} ${styles[`transitionPanel${name[0].toUpperCase()}${name.slice(1)}`]}`}
      data-page-transition-panel={name}
      style={{ zIndex }}
      custom={delay}
      variants={panelVariants}
    />)}
  </>
}
