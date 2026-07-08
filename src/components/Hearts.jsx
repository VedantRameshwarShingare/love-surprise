import { motion } from 'framer-motion'

const hearts = Array.from({ length: 14 }, (_, index) => ({
  id: index,
  left: 4 + (index % 7) * 12,
  top: 8 + (index % 5) * 16,
  size: 18 + (index % 4) * 8,
  duration: 10 + (index % 4) * 3,
  delay: index * 0.2,
}))

function Hearts() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-rose-300/70"
          initial={{ y: 900, x: 0, opacity: 0, scale: 0.6 }}
          animate={{
            y: [-200, 900],
            x: [0, 10, -10, 0],
            opacity: [0, 0.8, 0.4, 0],
            scale: [0.6, 1, 0.8],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
          style={{
            left: `${heart.left}%`,
            top: `${heart.top}%`,
            fontSize: `${heart.size}px`,
          }}
        >
          ♥
        </motion.div>
      ))}
    </div>
  )
}

export default Hearts
