import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/Button'
import { StatusNotice } from '../../components/StatusNotice'
import { CALCULATION_UNAVAILABLE, SAVE_NOT_READY, SAVE_REQUIRES_SIGN_IN } from '../../copy'
import { useSession } from '../../session/useSession'
import { parseDatasetCells, parseDatasetText, parseNumberToken } from './parseDataset'

type DatasetEditorProps = {
  headingId?: string
}

export function DatasetEditor({ headingId }: DatasetEditorProps) {
  const { user } = useSession()
  const addId = useId()
  const pasteId = useId()
  const [cells, setCells] = useState<string[]>([])
  const [draft, setDraft] = useState('')
  const [pasteText, setPasteText] = useState('')
  const [errors, setErrors] = useState<string[]>([])
  const [notice, setNotice] = useState<string | null>(null)

  function clearMessages() {
    setErrors([])
    setNotice(null)
  }

  function addValue() {
    clearMessages()
    if (parseNumberToken(draft) === null) {
      setErrors([
        draft.trim().length === 0
          ? 'Enter a number before adding a value.'
          : `"${draft.trim()}" is not a number. Use digits, an optional sign, and a decimal point.`,
      ])
      return
    }
    setCells((current) => [...current, draft.trim()])
    setDraft('')
  }

  function applyPaste(replace: boolean) {
    clearMessages()
    const parsed = parseDatasetText(pasteText)
    if (parsed.errors.length > 0) {
      setErrors(parsed.errors.map((error) => error.message))
      return
    }
    if (parsed.values.length === 0) {
      setErrors(['Paste or type at least one number. Empty input is not a dataset.'])
      return
    }
    const next = parsed.values.map(String)
    setCells((current) => (replace ? next : [...current, ...next]))
    setPasteText('')
  }

  function updateCell(index: number, value: string) {
    clearMessages()
    setCells((current) => current.map((cell, cellIndex) => (cellIndex === index ? value : cell)))
  }

  function removeCell(index: number) {
    clearMessages()
    setCells((current) => current.filter((_, cellIndex) => cellIndex !== index))
  }

  function validateCurrent(): boolean {
    if (cells.length === 0) {
      setErrors(['The dataset is empty. Add, paste, or type at least one number.'])
      return false
    }
    const parsed = parseDatasetCells(cells)
    if (parsed.errors.length > 0) {
      setErrors(parsed.errors.map((error) => error.message))
      return false
    }
    return true
  }

  function runScratchCalculation() {
    clearMessages()
    if (!validateCurrent()) {
      return
    }
    setNotice(CALCULATION_UNAVAILABLE)
  }

  function saveDataset() {
    clearMessages()
    if (!validateCurrent()) {
      return
    }
    setNotice(user ? SAVE_NOT_READY : SAVE_REQUIRES_SIGN_IN)
  }

  return (
    <div className="grid gap-4">
      <div>
        <h2 id={headingId} className="text-xl font-semibold text-white">
          Quick dataset input
        </h2>
        <p className="mt-2 text-sm text-mist-300">
          Type, paste, edit, or remove numbers here. Values stay on this computer in the current
          screen. Official statistics are calculated by the server in a later phase, not in the
          browser.
        </p>
      </div>

      <form
        className="grid gap-3 sm:grid-cols-[1fr_auto]"
        onSubmit={(event) => {
          event.preventDefault()
          addValue()
        }}
      >
        <div className="grid gap-1.5">
          <label htmlFor={addId} className="text-sm font-medium text-mist-100">
            Add a number
          </label>
          <input
            id={addId}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            inputMode="decimal"
            autoComplete="off"
            className="min-h-11 w-full min-w-0 rounded-lg border border-navy-600 bg-navy-950 px-3 py-2 text-mist-50"
          />
        </div>
        <div className="flex items-end">
          <Button type="submit">Add value</Button>
        </div>
      </form>

      <div className="grid gap-2">
        <label htmlFor={pasteId} className="text-sm font-medium text-mist-100">
          Paste numbers
        </label>
        <p className="text-sm text-mist-300">
          Separate values with spaces, commas, tabs, or new lines. Negatives, decimals, and repeats
          are allowed.
        </p>
        <textarea
          id={pasteId}
          value={pasteText}
          onChange={(event) => setPasteText(event.target.value)}
          rows={4}
          className="w-full min-w-0 rounded-lg border border-navy-600 bg-navy-950 px-3 py-2 text-mist-50"
        />
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => applyPaste(false)}>
            Add pasted values
          </Button>
          <Button variant="secondary" onClick={() => applyPaste(true)}>
            Replace with pasted values
          </Button>
        </div>
      </div>

      {cells.length === 0 ? (
        <p className="rounded-lg border border-dashed border-navy-600 px-3 py-4 text-sm text-mist-300">
          No values yet. Add a number or paste a list to start a local dataset.
        </p>
      ) : (
        <ol className="grid gap-2">
          {cells.map((cell, index) => {
            const invalid = parseNumberToken(cell) === null
            const inputId = `${addId}-cell-${index}`
            return (
              <li
                key={inputId}
                className="grid min-w-0 gap-2 rounded-lg border border-navy-700 bg-navy-950 p-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end"
              >
                <div className="grid min-w-0 gap-1">
                  <label htmlFor={inputId} className="text-sm text-mist-300">
                    Value {index + 1}
                  </label>
                  <input
                    id={inputId}
                    value={cell}
                    aria-invalid={invalid || undefined}
                    onChange={(event) => updateCell(index, event.target.value)}
                    className={`min-h-11 w-full min-w-0 rounded-lg border bg-navy-900 px-3 py-2 text-mist-50 ${
                      invalid ? 'border-danger' : 'border-navy-600'
                    }`}
                  />
                </div>
                <Button
                  variant="danger"
                  className="w-full sm:w-auto"
                  aria-label={`Remove value ${index + 1}`}
                  onClick={() => removeCell(index)}
                >
                  Remove
                </Button>
              </li>
            )
          })}
        </ol>
      )}

      {errors.length > 0 ? (
        <div role="alert" className="grid gap-1 rounded-lg border border-danger/40 bg-navy-800 px-3 py-2">
          {errors.map((error) => (
            <p key={error} className="text-sm text-danger">
              {error}
            </p>
          ))}
        </div>
      ) : null}

      {notice ? <StatusNotice>{notice}</StatusNotice> : null}

      <div className="flex flex-wrap gap-2">
        <Button onClick={runScratchCalculation}>Keep values for a scratch calculation</Button>
        <Button variant="secondary" onClick={saveDataset}>
          Save dataset
        </Button>
        {cells.length > 0 ? (
          <Button
            variant="ghost"
            onClick={() => {
              clearMessages()
              setCells([])
            }}
          >
            Clear values
          </Button>
        ) : null}
      </div>
      <p className="text-sm text-mist-300">
        Scratch editing stays available while signed out. Saving requires sign-in.{' '}
        {user ? (
          'You are signed in, but dataset storage is not available yet.'
        ) : (
          <Link to="/sign-in" className="text-electric-300 underline-offset-2 hover:underline">
            Open the sign-in screen
          </Link>
        )}
      </p>
    </div>
  )
}
