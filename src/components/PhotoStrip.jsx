import { useEffect, useState } from 'react'
import { Camera } from 'lucide-react'
import { Reveal, SectionHeading, TiltCard } from './ui'
import { photos } from '../data/profile'

/**
 * Only renders once at least one photo actually exists on disk,
 * so the page never shows broken frames.
 */
function useExistingPhotos(items) {
  const key = items.map((p) => p.src).join('|')
  const [found, setFound] = useState([])

  useEffect(() => {
    let cancelled = false
    let timer

    const check = (attempt = 0) => {
      Promise.all(
        items.map(
          (item) =>
            new Promise((resolve) => {
              const img = new Image()
              img.onload = () => resolve(item)
              img.onerror = () => resolve(null)
              img.src = attempt ? `${item.src}?retry=${attempt}` : item.src
            })
        )
      ).then((list) => {
        if (cancelled) return
        const ready = list.filter(Boolean)
        setFound(ready)
        // if something didn't load, try once more before giving up
        if (ready.length < items.length && attempt < 1) {
          timer = setTimeout(() => check(attempt + 1), 1200)
        }
      })
    }

    check()
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [key]) // eslint-disable-line react-hooks/exhaustive-deps

  return found
}

export default function PhotoStrip() {
  const found = useExistingPhotos(photos)
  if (!found.length) return null

  return (
    <section id="photos" className="section photos">
      <div className="container">
        <SectionHeading
          eyebrow="Off screen"
          title="Life, beyond"
          highlight="the code."
          description="Because a portfolio is a person, not just a stack of technologies."
          align="center"
        />

        <div className={`photo-strip photo-strip--${found.length}`}>
          {found.map((photo, i) => (
            <Reveal key={photo.src} delay={0.09 * i} className="photo-slot">
              <TiltCard className={`photo-card photo-card--${i}`} strength={8}>
                <span className="photo-tape" aria-hidden="true" />
                <div className="photo-frame">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      const slot = e.currentTarget.closest('.photo-slot')
                      if (slot) slot.style.display = 'none'
                    }}
                  />
                  <span className="photo-sheen" aria-hidden="true" />
                </div>
                <div className="photo-caption">
                  <span>{photo.caption}</span>
                  <Camera size={13} aria-hidden="true" />
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
