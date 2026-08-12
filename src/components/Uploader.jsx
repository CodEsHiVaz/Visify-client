import { useRef, useState } from 'react'
import { uploadPdf } from '../api'
import { ErrorBox } from './ui'

const MAX_BYTES = 1024 * 1024 // 1 MB

export default function Uploader({ onDone }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef(null)

  async function handleFile(file) {
    setError('')
    if (!file) return
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      setError('Please choose a PDF file.')
      return
    }
    if (file.size > MAX_BYTES) {
      setError('PDF must be under 1 MB.')
      return
    }
    setBusy(true)
    try {
      const data = await uploadPdf(file)
      onDone(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }

  function onDrop(e) {
    e.preventDefault()
    setDragging(false)
    handleFile(e.dataTransfer.files?.[0])
  }

  return (
    <div className="panel center">
      <h1 className="hero-title">Learn anything, visually.</h1>
      <p className="hero-sub">
        Upload a PDF and get a designed slide deck, a quiz, and a personal
        learning analysis — powered by Gemini.
      </p>

      <div
        className={`dropzone ${dragging ? 'drag' : ''} ${busy ? 'disabled' : ''}`}
        onClick={() => !busy && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          hidden
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        {busy ? (
          <>
            <div className="spinner" />
            <p>Reading your PDF…</p>
          </>
        ) : (
          <>
            <div className="dropzone-icon">📄</div>
            <p className="dropzone-title">Drop a PDF here, or click to browse</p>
            <p className="dropzone-hint">Max 1 MB</p>
          </>
        )}
      </div>

      {error && <ErrorBox message={error} />}
    </div>
  )
}
