import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { MAIN_NAV } from '../src/nav'
import { mockApi, renderApp } from './helpers'

describe('app shell', () => {
  it('shows the product name, planned navigation, and dashboard placeholders', async () => {
    mockApi()
    renderApp('/')

    expect(screen.getByRole('heading', { name: 'The Techies Stats Calc' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute(
      'href',
      '#main-content',
    )

    const mainNav = screen.getByRole('navigation', { name: 'Main' })
    for (const item of MAIN_NAV) {
      expect(mainNav).toHaveTextContent(item.label)
    }

    expect(screen.getByRole('link', { name: 'Sign in' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Recover account' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Welcome to The Techies Stats Calc' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Quick dataset input' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Saved datasets' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Recent calculations' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Learning resources' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Modules' })).toBeInTheDocument()
    expect(
      screen.getByText(/Official statistics are calculated by the server in a later phase/),
    ).toBeInTheDocument()
    expect(screen.queryByText(/mean\s*[:=]/i)).not.toBeInTheDocument()
  })

  it('opens a planned destination from the main navigation', async () => {
    mockApi()
    renderApp('/descriptive')

    expect(await screen.findByRole('heading', { name: 'Descriptive Statistics' })).toBeInTheDocument()
    expect(screen.getByText(/does not compute official statistics in the browser/)).toBeInTheDocument()
  })

  it('asks signed-out users to sign in before personal pages', async () => {
    mockApi()
    renderApp('/datasets')

    expect(await screen.findByRole('heading', { name: 'My Datasets' })).toBeInTheDocument()
    expect(await screen.findByText(/Saved datasets require sign-in/)).toBeInTheDocument()
    expect(await screen.findByRole('link', { name: 'Open the sign-in screen' })).toBeInTheDocument()
  })
})
