import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Envelope from '../components/Envelope'
import Hearts from '../components/Hearts'
import MusicPlayer from '../components/MusicPlayer'
import { decodeMessage } from '../utils/decodeMessage'

const DEFAULT_MESSAGE = 'You make ordinary moments feel radiant, and every memory with us feels like a promise worth keeping.'

function isValidPayload(data) {
  return Boolean(
    data &&
      typeof data === 'object' &&
      typeof data.to === 'string' &&
      data.to.trim().length > 0 &&
      typeof data.message === 'string' &&
      data.message.trim().length > 0
  )
}

function Surprise() {
  const location = useLocation()
  const prefersReducedMotion = useReducedMotion()
  const params = useMemo(() => new URLSearchParams(location.search), [location.search])
  const payload = params.get('data')
  const decoded = useMemo(() => decodeMessage(payload), [payload])
  const isValid = useMemo(() => isValidPayload(decoded), [decoded])
  const recipient = isValid ? decoded.to.trim() : 'my love'
  const message = isValid ? decoded.message.trim() : DEFAULT_MESSAGE

  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    document.title = `A Love Letter for ${recipient}`
    return () => {
      document.title = 'Love Surprise'
    }
  }, [recipient])

  const handleToggle = () => {
    if (!isValid) {
      return
    }

    setIsOpen((value) => !value)
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.92),_rgba(255,233,239,0.84)_42%,_rgba(255,240,226,0.95)_100%)] px-4 py-6 text-slate-800 sm:px-6 sm:py-8 lg:px-8">
      <Hearts />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-6">
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="w-full text-center"
        >
          <Link to="/" className="mb-4 inline-flex items-center text-sm font-semibold text-rose-500 transition hover:text-rose-700" aria-label="Return to the home page">
            ← Back home
          </Link>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-rose-400">
            A private little moment
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-rose-950 sm:text-4xl">
            A heartfelt surprise for {recipient}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg leading-8 text-slate-600">
            Tap the envelope and let the love letter bloom with warmth and charm.
          </p>
        </motion.header>

        <MusicPlayer />

        {!isValid ? (
          <motion.div
            role="alert"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            className="w-full max-w-xl rounded-[1.4rem] border border-rose-200/70 bg-white/80 p-6 text-center shadow-sm"
          >
            <p className="text-lg font-semibold text-rose-700">Invalid or expired link</p>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              This surprise link is missing or invalid. Please ask for a fresh link or return home to create one.
            </p>
          </motion.div>
        ) : (
          <Envelope isOpen={isOpen} onToggle={handleToggle} recipient={recipient} message={message} />
        )}
      </div>
    </div>
  )
}

export default Surprise
