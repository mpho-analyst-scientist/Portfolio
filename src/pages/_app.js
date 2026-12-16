import '@/styles/globals.css'
import { AnimatePresence, motion } from 'framer-motion'
import { useRouter } from 'next/router'
import TransitionEffect from '@/components/TransitionEffect'

const pageVariants = { initial: {}, enter: {}, exit: {} }

export default function App({ Component, pageProps }) {
  const router = useRouter()

  return <AnimatePresence mode="wait" initial={false}>
    <motion.div
      key={router.asPath}
      initial="initial"
      animate="enter"
      exit="exit"
      variants={pageVariants}
    >
      <Component {...pageProps} />
      <TransitionEffect />
    </motion.div>
  </AnimatePresence>
}
