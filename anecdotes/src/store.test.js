import { describe, it, beforeEach, vi, expect } from 'vitest'
import { renderHook, act} from '@testing-library/react'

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
})