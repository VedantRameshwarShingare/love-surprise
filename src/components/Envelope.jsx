import { motion, useReducedMotion } from 'framer-motion'
import Letter from './Letter'

function Envelope({ isOpen, onToggle, recipient, message }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-label={isOpen ? 'Close the love letter' : 'Open the love letter'}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01, y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="relative mx-auto flex w-full max-w-[360px] flex-col items-center justify-center rounded-[2rem] border border-white/70 bg-white/60 p-4 shadow-[0_35px_90px_rgba(244,114,182,0.2)] backdrop-blur-xl"
    >
      <div className="relative h-[270px] w-full max-w-[320px] [perspective:1200px]">
        <div className="absolute left-1/2 top-[-14px] z-10 h-8 w-16 -translate-x-1/2 rounded-full border border-rose-200/70 bg-white/90 shadow-sm" />

        <motion.div
          animate={prefersReducedMotion ? { rotateX: isOpen ? 180 : 0 } : { rotateX: isOpen ? 180 : 0 }}
          transition={{ duration: 0.75, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-[1.4rem] border border-rose-200/80 bg-gradient-to-br from-rose-100 via-white to-rose-50 shadow-inner"
        >
          <div className="absolute inset-x-0 top-0 h-[135px] rounded-t-[1.4rem] bg-gradient-to-b from-rose-200/80 to-rose-100/40" />
          <div className="absolute inset-x-0 top-0 h-[135px] rounded-t-[1.4rem] border-b border-rose-100/70" />
          <div className="absolute inset-x-0 top-[124px] h-[2px] bg-rose-100/80" />
          <div className="absolute left-1/2 top-[135px] h-0 w-0 -translate-x-1/2 border-x-[145px] border-b-[95px] border-x-transparent border-b-rose-100/70" />
          <div className="absolute left-1/2 top-[135px] h-0 w-0 -translate-x-1/2 border-x-[145px] border-b-[95px] border-x-transparent border-b-white/40" />
          <div className="absolute left-1/2 top-[125px] h-[2px] w-[260px] -translate-x-1/2 bg-rose-200/90" />
        </motion.div>

        <div className="absolute inset-0 rounded-[1.4rem] border border-rose-200/60 bg-white/40" />
        <Letter recipient={recipient} message={message} isOpen={isOpen} />
      </div>

      <div className="mt-4 text-sm font-medium text-rose-500">
        {isOpen ? 'The love note is glowing now.' : 'Tap to open the envelope'}
      </div>
    </motion.button>
  )
}

export default Envelope
