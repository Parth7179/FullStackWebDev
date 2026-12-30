const baseUrl = 'http://localhost:3001/anecdotes'

export const getAll = async () => {
  const response = await fetch(baseUrl)

  if(!response.ok){
    const data = await response.json()
    throw new Error(data.error)
  }

  return response.json()
}

export const createAnecdote = async (content) => {
  const options = {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(content)
  }
  const response = await fetch(baseUrl, options)

  if(!response.ok){
    const data = await response.json()
    throw new Error(data.error)
  }

  return response.json()
} 

export const updateAnecdote = async (updatedAnecdote) => {
  const options = {
    method:'PUT',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(updatedAnecdote)
  }

  const response = await fetch(`${baseUrl}/${updatedAnecdote.id}`, options)

  if(!response.ok){
    const data = await response.json()
    throw new Error(data.error)
  }

  return response.json()
}