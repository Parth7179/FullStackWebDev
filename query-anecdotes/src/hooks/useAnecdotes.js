import { useQueryClient, useMutation, useQuery} from '@tanstack/react-query'
import { getAll,createAnecdote, updateAnecdote } from '../services/request'

export const useAnecdotes = () => {
  const queryClient = useQueryClient()

  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: getAll,
    retry: 1,
    refetchOnWindowFocus: false,
  })

  const newAnecdoteMutation = useMutation({
    mutationFn: createAnecdote,
    onSuccess : (newAnecdote) => {
      const anecdotes = queryClient.getQueryData(['anecdotes'])
      queryClient.setQueryData(['anecdotes'], anecdotes.concat(newAnecdote))
    }
  })
  const updateAnecdoteMutation = useMutation({
    mutationFn: updateAnecdote,
    onSuccess: (updatedAnecdote) => {
      const anecdotes =  queryClient.getQueryData(['anecdotes'])
      const updatedAnecdotes = anecdotes.map( a=> a.id === updatedAnecdote.id? updatedAnecdote: a)
      queryClient.setQueryData(['anecdotes'], updatedAnecdotes)
    }
  })


  return {
    anecdotes: result.data,
    isPending: result.isPending,
    isError: result.isError,
    addAnecdote: (content) => newAnecdoteMutation.mutate({content}),
    addVote: (anecdote) => updateAnecdoteMutation.mutate({...anecdote, votes: anecdote.votes+1})
  }
}