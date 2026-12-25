import { ReactNode, useEffect, useRef, useState } from 'react'

/** Fades its content up the first time it scrolls into view; `delay` (ms) staggers neighbours. */
export default function Reveal({ children, className = '', delay = 0, threshold = 0.01 }: { children: ReactNode; className?: string; delay?: number; threshold?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true)
        observer.disconnect()
      }
    }, { threshold })
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [threshold])

  return (
    <div ref={ref} className={`reveal ${shown ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}
