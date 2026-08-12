import { useEffect, useState } from 'react'
import { getAnalysis } from '../api'
import { ErrorBox, Loader } from './ui'

export default function Analysis({ sessionId, answers, onRestart }) {
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  function load() {
    setError('')
    setResult(null)
    getAnalysis(sessionId, answers)
      .then(setResult)
      .catch((e) => setError(e.message))
  }

  // Runs once; answers don't change on this screen.
  useEffect(load, [])

  if (error) return <ErrorBox message={error} onRetry={load} />
  if (!result) return <Loader label="Analyzing your learning…" />

  return (
    <div className="panel">
      <div className="report-frame">
        <iframe title="Your learning report" srcDoc={result.report_html} sandbox="" />
      </div>
      <div className="row center-row">
        <button className="btn primary" onClick={onRestart}>
          Learn another document
        </button>
      </div>
    </div>
  )
}
