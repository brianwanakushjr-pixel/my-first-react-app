import { useState, useEffect } from 'react'
import TaskItem from './TaskItem'
import './App.css'

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks')
    return saved ? JSON.parse(saved) : []
  })
  const [input, setInput] = useState('')

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  function addTask() {
    if (input === '') return
    setTasks([...tasks, { text: input, done: false}])
    setInput('')
  }

  function toggleDone(index) {
    const updated = tasks.map((task, i) => 
      i === index ? { ...task, done: !task.done } : task
    )
   setTasks(updated)
  }

  function deleteTask(index) {
    const updated = tasks.filter((_, i) => i !== index)
    setTasks(updated)
  }
  
  return (
    <div className="container">
      <h1>My Todo LIst</h1>
        <ul>
          <div className="input-row">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter a task..."/>
              <button onClick={addTask}>Add</button>
          </div>
          {tasks.map((task, index) => (
            <TaskItem
              key={index}
              task={task}
              index={index}
              toggleDone={toggleDone}
              deleteTask={deleteTask}
            />
          ))}
        </ul>
    </div>
  )
}

export default App