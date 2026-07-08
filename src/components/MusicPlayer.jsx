import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const MELODY = [261.63, 329.63, 392, 440]

function MusicPlayer() {
  const prefersReducedMotion = useReducedMotion()
  const [isPlaying, setIsPlaying] = useState(false)
  const audioContextRef = useRef(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!isPlaying || typeof window === 'undefined') {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current)
        intervalRef.current = null
      }
      if (audioContextRef.current) {
        audioContextRef.current.close()
        audioContextRef.current = null
      }
      return undefined
    }

    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) {
      return undefined
    }

    const audioContext = new AudioContextClass()
    audioContextRef.current = audioContext
    const masterGain = audioContext.createGain()
    masterGain.gain.value = 0.03
    masterGain.connect(audioContext.destination)

    let step = 0
    intervalRef.current = window.setInterval(() => {
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()
      const currentNote = MELODY[step % MELODY.length]

      oscillator.type = 'sine'
      oscillator.frequency.value = currentNote
      gainNode.gain.setValueAtTime(0.0001, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.012, audioContext.currentTime + 0.02)
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.4)

      oscillator.connect(gainNode)
      gainNode.connect(masterGain)
      oscillator.start()
      oscillator.stop(audioContext.currentTime + 0.42)

      step += 1
    }, 700)

    return () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current)
        intervalRef.current = null
      }
      masterGain.disconnect()
      audioContext.close()
      audioContextRef.current = null
    }
  }, [isPlaying])

  return (
    <motion.button
      type="button"
      aria-pressed={isPlaying}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => setIsPlaying((value) => !value)}
      className="rounded-full border border-rose-200/80 bg-white/80 px-4 py-2 text-sm font-semibold text-rose-600 shadow-sm backdrop-blur transition hover:border-rose-300 hover:text-rose-700"
    >
      {isPlaying ? '♪ Pause melody' : '♫ Play soft melody'}
    </motion.button>
  )
}

export default MusicPlayer
