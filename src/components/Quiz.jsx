import { useEffect, useState } from 'react'
import { getQuiz } from '../api'
import { ErrorBox, Loader } from './ui'

export default function Quiz({ sessionId, onSubmit }) {
  const [quiz, setQuiz] = useState(null)
  const [error, setError] = useState('')
  const [answers, setAnswers] = useState({}) // question id -> option index

  function load() {
    setError('')
    setQuiz(null)
    getQuiz(sessionId).then(setQuiz).catch((e) => setError(e.message))
  }

  useEffect(load, [sessionId])

  if (error) return <ErrorBox message={error} onRetry={load} />
  if (!quiz) return <Loader label="Writing your quiz…" />

  const answeredCount = Object.keys(answers).length
  const allAnswered = answeredCount === quiz.questions.length

  function choose(qid, idx) {
    setAnswers((prev) => ({ ...prev, [qid]: idx }))
  }

  function submit() {
    // Order answers by question order for the backend.
    const ordered = quiz.questions.map((q) => answers[q.id])
    onSubmit(ordered)
  }

  return (
    <div className="panel">
      <div className="panel-head">
        <h2>Quiz — {quiz.topic}</h2>
        <span className="count">
          {answeredCount} / {quiz.questions.length}
        </span>
      </div>

      <div className="quiz-list">
        {quiz.questions.map((q, qi) => (
          <div className="question" key={q.id}>
            <p className="q-text">
              <span className="q-num">{qi + 1}</span>
              {q.question}
            </p>
            <div className="options">
              {q.options.map((opt, oi) => (
                <label
                  key={oi}
                  className={`option ${answers[q.id] === oi ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name={`q-${q.id}`}
                    checked={answers[q.id] === oi}
                    onChange={() => choose(q.id, oi)}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="row end">
        <button className="btn primary" disabled={!allAnswered} onClick={submit}>
          {allAnswered ? 'See my results →' : `Answer all ${quiz.questions.length} questions`}
        </button>
      </div>
    </div>
  )
}
