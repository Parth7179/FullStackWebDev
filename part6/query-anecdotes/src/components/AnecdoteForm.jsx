import { useAnecdotes } from "../hooks/useAnecdotes"

const AnecdoteForm = () => {
  const { addAnecdote } = useAnecdotes()
  const onCreate = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    event.target.reset()
    if(content.length < 5){
      // temporary
      alert('anecdote must be at least 5 characters long')
      return
    }
    addAnecdote(content)
    console.log('new anecdote')
  }

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={onCreate}>
        <input name="anecdote" />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm