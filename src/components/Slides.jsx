import { useEffect, useState } from 'react'
import { getSlides } from '../api'
import { ErrorBox, Loader } from './ui'

export default function Slides({ sessionId, onNext }) {
  const [deck, setDeck] = useState(null)
  const [error, setError] = useState('')
  const [i, setI] = useState(0)

  function load() {
    setError('')
    setDeck(null)
    getSlides(sessionId).then(setDeck).catch((e) => setError(e.message))
  }

  useEffect(load, [sessionId])

  if (error) return <ErrorBox message={error} onRetry={load} />
  if (!deck) return <Loader label="Designing your slides…" />

  const slide = deck.slides[i]
  const last = i === deck.slides.length - 1

  return (
    <div className="panel">
      <div className="panel-head">
        <h2>{deck.topic}</h2>
        <span className="count">
          {i + 1} / {deck.slides.length}
        </span>
      </div>

      <div className="slide-frame">
        <iframe
          key={i}
          title={slide.title}
          srcDoc={slide.html}
          sandbox=""
        />
      </div>

      <div className="dots">
        {deck.slides.map((_, idx) => (
          <button
            key={idx}
            className={`dot ${idx === i ? 'active' : ''}`}
            onClick={() => setI(idx)}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>

      <div className="row between">
        <button className="btn ghost" disabled={i === 0} onClick={() => setI(i - 1)}>
          ← Prev
        </button>
        {last ? (
          <button className="btn primary" onClick={onNext}>
            Take the quiz →
          </button>
        ) : (
          <button className="btn" onClick={() => setI(i + 1)}>
            Next →
          </button>
        )}
      </div>
    </div>
  )
}
