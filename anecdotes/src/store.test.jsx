import { describe, it, beforeEach, vi, expect } from 'vitest'
import { renderHook, act, render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import userEvent from '@testing-library/user-event'
import AnecdoteList from './components/AnecdoteList'
import Filter from './components/Filter'

vi.mock('./Services/anecdotes', () => ({
  default : {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    deleteAnec: vi.fn(),
  }
}))

import anecdotesService from './Services/anecdotes'
import { useAnecdoteStore, useAnecdoteActions, useAnecdotes } from './store'
import { useNoteActions } from '../../../Part6-Learning/noteApp/src/store'

beforeEach(() => {
  useAnecdoteStore.setState({ anecdotes:[], filter:'' })
  vi.clearAllMocks()
})

describe('useAnecdoteActions()', () => {

  it('initialize loads anecdotes from services', async () => {

      const mockAnecdote = [{ id: 1, content:'one', votes:0 }]
      anecdotesService.getAll.mockResolvedValue(mockAnecdote)
    
      const { result } = renderHook(() => useAnecdoteActions())
      await act( async () => {
        await result.current.initialize()
      })
      const { result: anecdotesResult } = renderHook(() => useAnecdotes())
      expect(anecdotesResult.current).toEqual(mockAnecdote)
  })

  it('anecdotes received are sorted', async () => {
    const anecdotes = [
      { id: 1, content:'one', votes:0 },
      { id: 2, content:'two', votes:10 }
    ]
      anecdotesService.getAll.mockResolvedValue(anecdotes)

    const { result } = renderHook(() => useAnecdoteActions())
    await act(async () => {
      await result.current.initialize()
    })

    const { result: anecdotesResult } = renderHook(() => useAnecdotes())

    expect( anecdotesResult.current).toEqual([
      anecdotes[1],
      anecdotes[0]
      ])
  })

  it('React component receives properly filtered list of anecdotes', async () => {
    const anecdotes = [
      { id: 1, content:'first', votes:0 },
      { id: 2, content:'second', votes:18 },
      { id: 3, content:'third', votes:12 }
    ]

    useAnecdoteStore.setState({ anecdotes, filter:'' })
    const user = userEvent.setup()

    render(
      <>
        <Filter />
        <AnecdoteList />
      </>
    )
    const input = screen.getByTestId('filter')
    await user.type(input, 'second')

    expect(screen.getByText('second')).toBeVisible()
    expect(screen.queryByText('first')).not.toBeInTheDocument()
    expect(screen.queryByText('third')).not.toBeInTheDocument()

  })

  it('voting increases the number of votes', async () => {
    const anecdotes = [{ id: 1, content:'one', votes:0 }]
    useAnecdoteStore.setState({ anecdotes })

    anecdotesService.update.mockResolvedValue({id: 1, content:'one', votes:1})
    const { result } = renderHook(() => useAnecdoteActions())

    await act(async () => {
      await result.current.addVote(1)
    })

    const { result : anecdotesResult } = renderHook(() => useAnecdotes())
    expect(anecdotesResult.current[0].votes).toBe(1)
  })
})