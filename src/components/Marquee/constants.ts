export const marqueeOrientations = ['horizontal', 'vertical'] as const

export const marqueeDefaults = {
  orientation: 'horizontal',
  reverse: false,
  paused: false,
  pauseOnHover: true,
  repeat: 4,
  duration: 20,
  gap: '1rem',
  fade: true,
} as const
