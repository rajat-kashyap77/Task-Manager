import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import TodoItem from './Todoitem.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div style={{
      backgroundColor:"lightblue",
      height:"700px",
      width:"100%",
    }}>
      <TodoItem />
    </div>
  </StrictMode>,
)
