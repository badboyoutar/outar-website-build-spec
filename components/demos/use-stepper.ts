'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

/** Advances an index from 0..total on an interval after `run()`; -1 means idle. */
export function useStepper(total: number, interval = 700) {
  const [step, setStep] = useState(-1)
  const [running, setRunning] = useState(false)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)
  const reduced = usePrefersReducedMotion()

  const clear = () => {
    if (timer.current) clearInterval(timer.current)
    timer.current = null
  }

  const run = useCallback(() => {
    clear()
    if (reduced) {
      setStep(total)
      setRunning(false)
      return
    }
    setStep(0)
    setRunning(true)
    timer.current = setInterval(() => {
      setStep((s) => {
        if (s + 1 >= total) {
          clear()
          setRunning(false)
          return total
        }
        return s + 1
      })
    }, interval)
  }, [interval, reduced, total])

  const reset = useCallback(() => {
    clear()
    setStep(-1)
    setRunning(false)
  }, [])

  useEffect(() => clear, [])

  return { step, running, done: step >= total, run, reset }
}
