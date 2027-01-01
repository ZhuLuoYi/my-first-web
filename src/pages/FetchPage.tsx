import { useEffect, useState } from 'react'

type Todo = {
  id: number
  text: string
  done: boolean
}

function FetchPage() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(true)

  async function load() {
    const response = await fetch('http://localhost:3000/todos')
    const data = await response.json()
    setTodos(data)
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  async function addTodo() {
    const text = input.trim()
    if (!text) return
    const response = await fetch('http://localhost:3000/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    })
    const newTodo = await response.json()
    setTodos([...todos, newTodo])
    setInput('')
  }

  async function toggleTodo(id: number) {
    const todo = todos.find(t => t.id === id)
    if (!todo) return
    await fetch(`http://localhost:3000/todos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done: !todo.done })
    })
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  async function deleteTodo(id: number) {
    await fetch(`http://localhost:3000/todos/${id}`, {
      method: 'DELETE'
    })
    setTodos(todos.filter(t => t.id !== id))
  }

  if (loading) {
    return <div>加载中...</div>
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">联网待办</h1>

      <div className="mb-4 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="输入要做什么..."
          className="flex-1 rounded-lg border border-gray-300 px-3 py-2"
        />
        <button
          onClick={addTodo}
          className="rounded-lg bg-primary px-5 py-2 font-medium text-white hover:opacity-90"
        >
          添加
        </button>
      </div>

      <ul className="flex flex-col gap-2">
        {todos.map((todo) => (
          <li key={todo.id} className="flex items-center gap-3 rounded-lg border border-gray-200 p-3">
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => toggleTodo(todo.id)}
              className="h-5 w-5 accent-pink-500"
            />
            <span className={todo.done ? 'line-through text-gray-400' : ''}>
              {todo.text}
            </span>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="ml-auto text-red-400 hover:text-red-600"
            >
              删除
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FetchPage
