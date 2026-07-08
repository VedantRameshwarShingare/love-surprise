import { motion, useReducedMotion } from 'framer-motion'

function Letter({ recipient, message, isOpen }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 26, scale: 0.95 }}
      animate={prefersReducedMotion ? { opacity: isOpen ? 1 : 0 } : { opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 24, scale: isOpen ? 1 : 0.93 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="absolute inset-x-3 top-8 rounded-[1.4rem] border border-rose-200/80 bg-gradient-to-br from-white via-rose-50 to-rose-100/90 p-5 text-left shadow-[0_20px_60px_rgba(244,114,182,0.18)]"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-rose-400">
        A little note for you
      </p>
      <h3 className="mt-3 text-2xl font-semibold text-rose-900">My dearest {recipient}</h3>
      <p className="mt-4 text-sm leading-7 text-rose-800/90">{message}</p>
      <p className="mt-6 text-sm font-medium text-rose-500">With love ❤️</p>
    </motion.div>
  )
}

export default Letter
