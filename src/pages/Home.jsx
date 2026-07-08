import { motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Hearts from '../components/Hearts'
import { encodeMessage } from '../utils/encodeMessage'

const DEFAULT_MESSAGE = 'You are my favorite chapter, my softest home, and my forever.'

function Home() {
  const navigate = useNavigate()
  const prefersReducedMotion = useReducedMotion()
  const [recipient, setRecipient] = useState('')
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')
  const [generatedLink, setGeneratedLink] = useState('')
  const [toastMessage, setToastMessage] = useState('')

  useEffect(() => {
    document.title = 'For You. With Love'
    return () => {
      document.title = 'Love Surprise'
    }
  }, [])

  useEffect(() => {
    if (!toastMessage) {
      return undefined
    }

    const timer = window.setTimeout(() => setToastMessage(''), 2200)
    return () => window.clearTimeout(timer)
  }, [toastMessage])

  const previewLink = useMemo(() => {
    const safeRecipient = recipient.trim() || 'my love'
    const safeMessage = message.trim() || DEFAULT_MESSAGE
    const payload = encodeMessage({ to: safeRecipient, message: safeMessage })
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://love-surprise.vercel.app'
    const query = new URLSearchParams({ data: payload })

    return `${origin}/surprise?${query.toString()}`
  }, [recipient, message])

  const buildShareLink = useCallback((nextRecipient, nextMessage) => {
    const payload = encodeMessage({ to: nextRecipient, message: nextMessage })
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://love-surprise.vercel.app'
    const query = new URLSearchParams({ data: payload })

    return `${origin}/surprise?${query.toString()}`
  }, [])

  const handleGenerate = () => {
    const safeRecipient = recipient.trim()
    const safeMessage = message.trim()

    if (!safeRecipient || !safeMessage) {
      setError('Please add both a recipient name and a heartfelt message.')
      setGeneratedLink('')
      return
    }

    setError('')
    const shareLink = buildShareLink(safeRecipient, safeMessage)
    setGeneratedLink(shareLink)
    setCopied(false)
    setToastMessage('')
    const query = new URLSearchParams({ data: encodeMessage({ to: safeRecipient, message: safeMessage }) })
    navigate(`/surprise?${query.toString()}`)
  }

  const handleCopy = async () => {
    if (!generatedLink) {
      setError('Generate a link first so it can be copied.')
      return
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(generatedLink)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = generatedLink
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.left = '-9999px'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }

      setCopied(true)
      setError('')
      setToastMessage('Link copied to your clipboard.')
    } catch {
      setError('Copy failed. Please copy the link manually.')
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.92),_rgba(255,229,236,0.8)_38%,_rgba(255,240,226,0.96)_100%)] px-4 py-6 text-slate-800 sm:px-6 sm:py-8 lg:px-8">
      <Hearts />

      <div className="relative mx-auto flex max-w-5xl items-center justify-center py-4 sm:py-8">
        <motion.main
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="w-full max-w-2xl rounded-[2rem] border border-white/70 bg-white/70 p-6 shadow-[0_35px_120px_rgba(244,114,182,0.24)] backdrop-blur-xl sm:p-10"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-rose-400">
            A romantic surprise for her
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-rose-950 sm:text-5xl">
            For You. With Love ❤️
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Create a beautiful surprise for someone special and share it with a single magical link.
          </p>

          <div className="mt-8 grid gap-4">
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
              <span className="text-[0.95rem]">Recipient name</span>
              <input
                value={recipient}
                onChange={(event) => setRecipient(event.target.value)}
                placeholder="Aurelia"
                autoComplete="name"
                required
                aria-describedby="recipient-help"
                className="rounded-2xl border border-rose-200/80 bg-white/80 px-4 py-3 text-base outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-200"
              />
            </label>
            <p id="recipient-help" className="-mt-1 text-sm text-slate-500">
              Add their name so the note feels personal.
            </p>

            <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
              <span className="text-[0.95rem]">Your message</span>
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder={DEFAULT_MESSAGE}
                rows="5"
                required
                aria-describedby="message-help"
                className="rounded-2xl border border-rose-200/80 bg-white/80 px-4 py-3 text-base outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-200"
              />
            </label>
            <p id="message-help" className="-mt-1 text-sm text-slate-500">
              Keep it warm, sincere, and a little unforgettable.
            </p>
          </div>

          {error ? (
            <p className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600" role="alert">
              {error}
            </p>
          ) : null}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleGenerate}
              className="rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-200 transition hover:brightness-105"
            >
              Generate Surprise Link
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCopy}
              disabled={!generatedLink}
              className="rounded-full border border-rose-200 bg-white/90 px-5 py-3 text-sm font-semibold text-rose-600 transition hover:border-rose-300 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {copied ? 'Copied!' : 'Copy Link'}
            </motion.button>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            className="mt-6 rounded-[1.4rem] border border-rose-100 bg-rose-50/80 p-4 text-left"
          >
            <p className="text-sm font-semibold text-rose-500">Preview link</p>
            <p className="mt-2 break-all text-sm text-slate-700">{previewLink}</p>
          </motion.div>

          {generatedLink ? (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              className="mt-4 rounded-[1.25rem] border border-rose-100 bg-white/80 p-4 text-left"
            >
              <p className="text-sm font-semibold text-rose-500">Share this magic link</p>
              <p className="mt-2 break-all text-sm text-slate-700">{generatedLink}</p>
            </motion.div>
          ) : null}

          {toastMessage ? (
            <motion.div
              role="status"
              aria-live="polite"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              className="mt-4 rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white shadow-lg"
            >
              {toastMessage}
            </motion.div>
          ) : null}
        </motion.main>
      </div>
    </div>
  )
}

export default Home
