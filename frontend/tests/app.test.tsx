import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../src/App'

describe('setup shell', () => {
  it('states that the web application is not built yet', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { name: 'The Techies Stats Calc' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Phase 1 setup is in place. The web application is not built yet.'),
    ).toBeInTheDocument()
  })
})
