import { render, screen, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { it, expect, vi, afterEach } from 'vitest'
import App from './App'
import fantasy from './data/fantasy.json'

afterEach(() => {
  cleanup()
})

vi.stubGlobal(
  'fetch',
  vi.fn(() =>
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve([
          {
            _id: '1',
            comment: 'Bellissimo libro',
            rate: 5,
          },
        ]),
    })
  )
)

it('renderizza Welcome', () => {
  render(<App />)

  expect(screen.getByText(/benvenuti in epibooks/i)).toBeInTheDocument()
})

it('renderizza tutte le cards', () => {
  render(<App />)

  const cards = screen.getAllByTestId('book-card')

  expect(cards.length).toBe(fantasy.length)
})

it('renderizza CommentArea', () => {
  render(<App />)

  expect(
    screen.getByText(/seleziona un libro per vedere i commenti/i)
  ).toBeInTheDocument()
})

it('filtra i libri con la ricerca', async () => {
  render(<App />)

  const input = screen.getByPlaceholderText(/cerca un libro/i)

  await userEvent.type(input, fantasy[0].title)

  const cards = screen.getAllByTestId('book-card')

  expect(cards.length).toBe(1)
})

it('cambia il bordo quando clicco un libro', async () => {
  render(<App />)

  const book = screen.getByAltText(fantasy[0].title)

  await userEvent.click(book)

  const selectedCard = screen
    .getAllByTestId('book-card')
    .find((card) => card.style.border.includes('red'))

  expect(selectedCard).toBeTruthy()
})

it('il primo bordo torna normale cliccando un secondo libro', async () => {
  render(<App />)

  const cards = screen.getAllByTestId('book-card')

  const firstBook = screen.getByAltText(fantasy[0].title)
  const secondBook = screen.getByAltText(fantasy[1].title)

  await userEvent.click(firstBook)
  await userEvent.click(secondBook)

  expect(cards[0]).toHaveStyle('border: 1px solid #ddd')
})

it('allinizio non ci sono commenti', () => {
  render(<App />)

  const comments = screen.queryAllByTestId('single-comment')

  expect(comments.length).toBe(0)
})

it('carica i commenti cliccando un libro', async () => {
  render(<App />)

  const book = screen.getByAltText(fantasy[0].title)

  await userEvent.click(book)

  const comment = await screen.findByText(/bellissimo libro/i)

  expect(comment).toBeInTheDocument()
})