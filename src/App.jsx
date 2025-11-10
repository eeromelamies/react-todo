import { useState, useEffect } from 'react'
import './App.css'
import axios from 'axios'
import Row from './component/row.jsx'

const url = "http://localhost:3001"

function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    axios.get(url)
      .then(response => {
        setTasks(response.data)
      })
      .catch(error => {
        alert(error.response && error.response.data ? error.response.data.message : error)
      })
  }, [])

  const addTask = () => {
  axios.post(url + "/create", { task })
    .then(response => {
      setTasks(prev => [...prev, response.data])
      setTask('')
    })
    .catch(error => {
      alert(error.response?.data?.error?.message || error)
    })
}


  const deleteTask = (deleted) => {
    axios.delete(url + "/delete/" + deleted)
      .then(response => {
        setTasks(prev => prev.filter(item => item.id !== deleted))
      })
      .catch(error => {
        alert(error.response && error.response.data && error.response.data.error ? error.response.data.error.message : error)
      })
  }

  return (
    <div>
      <h3>Todos</h3>
      <form onSubmit={(e) => { e.preventDefault(); addTask(); }}>
        <input
          placeholder='Add new task'
          value={task}
          onChange={e => setTask(e.target.value)}
        />
      </form>
      <ul>
        {
          tasks.map(item => (
            <Row item={item} key={item.id} deleteTask={deleteTask} />
          ))
        }
      </ul>
    </div>
  )
}

export default App
