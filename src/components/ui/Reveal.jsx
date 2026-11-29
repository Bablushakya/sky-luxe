import { motion } from 'framer-motion'

const variants = {
  up: {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0 },
  },
  down: {
    hidden: { opacity: 0, y: -35 },
    visible: { opacity: 1, y: 0 },
  },
  left: {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
}

const defaultVariant = { hidden: { opacity: 0, y: 25 }, visible: { opacity: 1, y: 0 } }

export default function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.65,
  className = '',
  as = 'div',
}) {
  const Tag = motion[as] || motion.div
  const activeVariant = variants[direction] || defaultVariant

  return (
    <Tag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={activeVariant}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </Tag>
  )
}
