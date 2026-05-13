import { useState } from 'react'

export default function FeedbackModal({ onClose }) {
  const [message, setMessage] = useState('')
  const [saved, setSaved] = useState(false)

  const handleSubmit = () => {
    if (!message.trim()) return

    const existingFeedback = JSON.parse(
      localStorage.getItem('hintro-feedback') || '[]'
    )

    const newFeedback = {
      id: Date.now(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
    }

    localStorage.setItem(
      'hintro-feedback',
      JSON.stringify([...existingFeedback, newFeedback])
    )

    setSaved(true)

    setTimeout(() => {
      setSaved(false)
      setMessage('')
      onClose()
    }, 900)
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div className="w-full max-w-[420px] rounded-xl bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-semibold text-[var(--color-text)]">
            Share your feedback
          </h2>

          <button
            onClick={onClose}
            className="h-8 w-8 rounded-md hover:bg-[var(--color-surface-soft)] transition"
          >
            ×
          </button>
        </div>

        <label className="block text-sm font-medium text-[var(--color-text)] mb-3">
          How can we improve Hintro for you?
        </label>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your feedback..."
          className="w-full min-h-[130px] resize-none rounded-lg border border-[var(--color-border)] p-3 text-sm outline-none focus:border-black"
        />

        {saved && (
          <p className="mt-3 text-sm font-medium text-green-600">
            Feedback saved successfully.
          </p>
        )}

        <div className="mt-5 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-md border border-[var(--color-border)] px-4 py-2 text-sm font-medium hover:bg-[var(--color-surface-soft)] transition"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={!message.trim()}
            className="rounded-md bg-[var(--color-primary)] px-4 py-2 text-sm font-medium text-[var(--color-primary-text)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  )
}