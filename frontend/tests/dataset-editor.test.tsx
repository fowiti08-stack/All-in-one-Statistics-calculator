import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { DatasetEditor } from '../src/features/dataset/DatasetEditor'
import { parseDatasetText } from '../src/features/dataset/parseDataset'
import { SessionProvider } from '../src/session/SessionContext'
import { mockApi } from './helpers'

function renderEditor() {
  mockApi()
  return render(
    <MemoryRouter>
      <SessionProvider>
        <DatasetEditor />
      </SessionProvider>
    </MemoryRouter>,
  )
}

describe('dataset editor', () => {
  it('shows an empty state before any values are entered', () => {
    renderEditor()
    expect(
      screen.getByText('No values yet. Add a number or paste a list to start a local dataset.'),
    ).toBeInTheDocument()
  })

  it('adds, edits, and removes numbers without computing a statistic', () => {
    renderEditor()

    fireEvent.change(screen.getByLabelText('Add a number'), { target: { value: '2' } })
    fireEvent.click(screen.getByRole('button', { name: 'Add value' }))
    fireEvent.change(screen.getByLabelText('Add a number'), { target: { value: '4' } })
    fireEvent.click(screen.getByRole('button', { name: 'Add value' }))

    expect(screen.getByLabelText('Value 1')).toHaveValue('2')
    expect(screen.getByLabelText('Value 2')).toHaveValue('4')

    fireEvent.change(screen.getByLabelText('Value 2'), { target: { value: '9' } })
    expect(screen.getByLabelText('Value 2')).toHaveValue('9')

    fireEvent.click(screen.getByRole('button', { name: 'Remove value 1' }))
    expect(screen.getByLabelText('Value 1')).toHaveValue('9')
    expect(screen.queryByLabelText('Value 2')).not.toBeInTheDocument()
    expect(screen.queryByText(/mean\s*[:=]/i)).not.toBeInTheDocument()
  })

  it('accepts pasted numbers, including negatives, decimals, and repeats', () => {
    renderEditor()

    fireEvent.change(screen.getByLabelText('Paste numbers'), {
      target: { value: '2, -4.5\n4\t4' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Add pasted values' }))

    expect(screen.getByLabelText('Value 1')).toHaveValue('2')
    expect(screen.getByLabelText('Value 2')).toHaveValue('-4.5')
    expect(screen.getByLabelText('Value 3')).toHaveValue('4')
    expect(screen.getByLabelText('Value 4')).toHaveValue('4')
  })

  it('shows an error for non-numeric input and for an empty dataset action', () => {
    renderEditor()

    fireEvent.change(screen.getByLabelText('Add a number'), { target: { value: 'score' } })
    fireEvent.click(screen.getByRole('button', { name: 'Add value' }))
    expect(screen.getByRole('alert')).toHaveTextContent('"score" is not a number')

    fireEvent.click(screen.getByRole('button', { name: 'Keep values for a scratch calculation' }))
    expect(screen.getByRole('alert')).toHaveTextContent('The dataset is empty')
  })

  it('keeps entered values and states that the browser does not compute official statistics', () => {
    renderEditor()

    fireEvent.change(screen.getByLabelText('Paste numbers'), {
      target: { value: '2 4 4 4 5 5 7 9' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Replace with pasted values' }))
    fireEvent.click(screen.getByRole('button', { name: 'Keep values for a scratch calculation' }))

    expect(screen.getByRole('status')).toHaveTextContent(
      'Official statistics are not computed in the browser',
    )
    expect(screen.getByLabelText('Value 1')).toHaveValue('2')
    expect(screen.queryByText(/mean\s*[:=]/i)).not.toBeInTheDocument()
  })

  it('parses pasted separators without calculating a result', () => {
    const parsed = parseDatasetText('2, 4; 4\n5')
    expect(parsed.values).toEqual([2, 4, 4, 5])
    expect(parsed.errors).toEqual([])
  })

  it('accepts signed and decimal tokens and rejects malformed numbers', () => {
    const parsed = parseDatasetText('+2 -0.25 1. .5 1.2.3 score')
    expect(parsed.values).toEqual([2, -0.25, 1, 0.5])
    expect(parsed.errors.map((error) => error.token)).toEqual(['1.2.3', 'score'])
  })
})
