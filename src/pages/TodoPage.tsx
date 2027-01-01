import { useState, useEffect, useRef } from 'react'


// 定义一个待办项的数据结构（你学过的对象）
type Todo = {
  id: number
  text: string
  done: boolean
}

// 子组件：显示一条待办（通过 props 接收数据和回调函数）
function TodoItem({ todo, onToggle, onDelete, onUpdate }: {
  todo: Todo
  onToggle: (id: number) => void
  onDelete: (id: number) => void
  onUpdate: (id: number, text: string) => void
}) {
  const [editing, setEditing] = useState(false)          // 是否在编辑
  const [draft, setDraft] = useState(todo.text)          // 编辑框里的文字
  const inputRef = useRef<HTMLInputElement>(null)        // 抓手，用来聚焦

  // 进入编辑状态后，自动聚焦输入框
  useEffect(() => {if (editing) {inputRef.current?.focus()}}, [editing])

  // 保存：把新文字传给父组件，退出编辑
  const save = () => {onUpdate(todo.id, draft)
    setEditing(false)
  }

  return (
    <li className="flex items-center gap-3 rounded-lg border border-gray-200 p-3">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        className="h-5 w-5 accent-pink-500"
      />

      {editing ? (
        <input
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') save() }}
          className="flex-1 rounded-lg border border-gray-300 px-2 py-1"
        />
      ) : (
        <span className={todo.done ? 'text-gray-400 line-through' : 'text-gray-800'}>
          {todo.text}
        </span>
      )}

      <button
        onClick={() => { setEditing(true); setDraft(todo.text) }}
        className="text-blue-400 hover:text-blue-600"
      >
        编辑
      </button>
      <button
        onClick={() => onDelete(todo.id)}
        className="ml-auto text-red-400 hover:text-red-600"
      >
        删除
      </button>
    </li>
  )
}


// 父组件：整个待办清单
function TodoPage() {
  const [todos, setTodos] = useState<Todo[]>(() => {
  const saved = localStorage.getItem('todos')   // 从仓库取
  return saved ? JSON.parse(saved) : []          // 有就还原成数组，没有就空数组
})

  const [input, setInput] = useState('')            // 输入框的内容
  const [filter, setFilter] = useState('all')       // 当前筛选：all / active / done
  // todos 一变，就自动存进 localStorage
  useEffect(() => {localStorage.setItem('todos', JSON.stringify(todos))}, [todos])

  // 添加一条待办
  const addTodo = () => {
    const text = input.trim()
    if (!text) return                               // 空的就不加
    setTodos([...todos, { id: Date.now(), text, done: false }])
    setInput('')                                    // 清空输入框
  }

  // 勾选/取消勾选：翻转 done
  const toggleTodo = (id: number) => {
    setTodos(todos.map(t => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  // 删除：过滤掉这一条
  const deleteTodo = (id: number) => {
    setTodos(todos.filter(t => t.id !== id))
  }
  // 编辑：改这一条的文字
const updateTodo = (id: number, text: string) => {
  setTodos(todos.map(t => (t.id === id ? { ...t, text } : t)))
}

// 计算还剩几条未完成
  const remaining = todos.filter(t => !t.done).length
    // 根据筛选标签，算出要显示的待办
  const visibleTodos = todos.filter(t => {
    if (filter === 'active') return !t.done   // 进行中：留没完成的
    if (filter === 'done') return t.done      // 已完成：留已完成的
    return true                                // 全部：都留
  })

  return (
    <div className="mx-auto mt-12 max-w-md px-4">
      <h1 className="mb-6 text-center text-2xl font-bold text-gray-800">
        我的待办清单
      </h1>
      <p className="mb-4 text-center text-sm text-gray-500">
        还剩 {remaining} 条未完成
      </p>
      {/* 输入框 + 按钮（受控组件） */}
      <div className="mb-6 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="输入要做什么..."
          className="flex-1 rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-primary"
        />
        <button
          onClick={addTodo}
          className="rounded-lg bg-primary px-5 py-2 font-medium text-white hover:opacity-90"
        >
          添加
        </button>
      </div>
       {/* 筛选标签 */}
      <div className="mb-4 flex gap-2">
        <button
          onClick={() => setFilter('all')}
          className={filter === 'all' ? 'rounded-full bg-primary px-4 py-1 text-sm text-white' : 'rounded-full bg-gray-100 px-4 py-1 text-sm text-gray-600'}
        >
          全部
        </button>
        <button
          onClick={() => setFilter('active')}
          className={filter === 'active' ? 'rounded-full bg-primary px-4 py-1 text-sm text-white' : 'rounded-full bg-gray-100 px-4 py-1 text-sm text-gray-600'}
        >
          进行中
        </button>
        <button
          onClick={() => setFilter('done')}
          className={filter === 'done' ? 'rounded-full bg-primary px-4 py-1 text-sm text-white' : 'rounded-full bg-gray-100 px-4 py-1 text-sm text-gray-600'}
        >
          已完成
        </button>
      </div>

      {/* 条件渲染 + map 渲染列表 */}
            {todos.length === 0 ? (
        <p className="text-center text-gray-400">还没有待办，先添加一条吧</p>
      ) : visibleTodos.length === 0 ? (
        <p className="text-center text-gray-400">这个分类下没有待办</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {visibleTodos.map(todo => (
           <TodoItem
            key={todo.id}
           todo={todo}
           onToggle={toggleTodo}
           onDelete={deleteTodo}
          onUpdate={updateTodo}
           />

          ))}
        </ul>
      )}

    </div>
  )
}

export default TodoPage
