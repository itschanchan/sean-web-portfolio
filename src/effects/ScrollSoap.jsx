import { useEffect } from 'react'

export default function ScrollSoap() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth'
    document.body.style.scrollBehavior = 'smooth'
  }, [])

  return null
}
