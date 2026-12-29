import { useQuery} from '@tanstack/react-query'
import { getAll } from '../services/request'

export const useAnecdotes = () => {
  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: getAll,
    retry: 1,
    refetchOnWindowFocus: false,
  })


  return {
    anecdotes: result.data,
    isPending: result.isPending,
    isError: result.isError
  }
}