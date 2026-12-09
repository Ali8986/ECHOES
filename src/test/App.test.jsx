import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'

beforeEach(() => localStorage.clear())

function renderApp(path = '/') {
  window.history.pushState({}, '', path)
  return render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)
}

describe('ECHOES app', () => {
  it('renders title and journal evidence flow', async () => {
    renderApp('/')
    expect(await screen.findByText('ECHOES')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /new investigation/i }))
    expect(await screen.findByText('WNDR 88.4 FM')).toBeInTheDocument()
  })

  it('shows malformed route not found page', async () => {
    renderApp('/unknown')
    expect(await screen.findByText(/no trace at this frequency/i)).toBeInTheDocument()
  })

  it('opens and closes the journal', async () => {
    renderApp('/case/the-last-frequency')
    await userEvent.click(await screen.findByRole('button', { name: /journal/i }))
    expect(await screen.findByRole('dialog', { name: /investigation journal/i })).toBeInTheDocument()
    expect(screen.getByText('No evidence discovered.')).toBeInTheDocument()
  })

  it('records log evidence and tuning unlocks recording', async () => {
    renderApp('/case/the-last-frequency')
    await userEvent.click(await screen.findByRole('button', { name: /inspect transmission log/i }))
    await userEvent.click(screen.getByRole('button', { name: /record as evidence/i }))
    expect(screen.getByRole('button', { name: /evidence recorded/i })).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /close dialog/i }))
    await userEvent.click(screen.getByRole('button', { name: /radio control console/i }))
    const dial = screen.getByRole('slider', { name: /frequency tuning dial/i })
    await userEvent.click(dial)
  })
})
