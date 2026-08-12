import { useState } from 'react'
import Uploader from './components/Uploader'
import Slides from './components/Slides'
import Quiz from './components/Quiz'
import Analysis from './components/Analysis'

const STEPS = ['Upload', 'Learn', 'Quiz', 'Results']

export default function App() {
  const [step, setStep] = useState(0)
  const [session, setSession] = useState(null) // { session_id, title, chars }
  const [answers, setAnswers] = useState([])

  function restart() {
    setSession(null)
    setAnswers([])
    setStep(0)
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="logo">✨</span> AI Learn
        </div>
        {session && <div className="doc-title">{session.title}</div>}
      </header>

      <Stepper current={step} />

      <main className="stage">
        {step === 0 && (
          <Uploader
            onDone={(data) => {
              setSession(data)
              setStep(1)
            }}
          />
        )}

        {step === 1 && session && (
          <Slides sessionId={session.session_id} onNext={() => setStep(2)} />
        )}

        {step === 2 && session && (
          <Quiz
            sessionId={session.session_id}
            onSubmit={(ordered) => {
              setAnswers(ordered)
              setStep(3)
            }}
          />
        )}

        {step === 3 && session && (
          <Analysis
            sessionId={session.session_id}
            answers={answers}
            onRestart={restart}
          />
        )}
      </main>
    </div>
  )
}

function Stepper({ current }) {
  return (
    <div className="stepper">
      {STEPS.map((label, i) => (
        <div
          key={label}
          className={`step ${i === current ? 'active' : ''} ${
            i < current ? 'done' : ''
          }`}
        >
          <span className="step-dot">{i < current ? '✓' : i + 1}</span>
          <span className="step-label">{label}</span>
        </div>
      ))}
    </div>
  )
}
