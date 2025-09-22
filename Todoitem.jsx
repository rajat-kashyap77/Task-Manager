import React, { useState, useEffect } from 'react';
import TodoInput from './TodoInput';
import TodoList from './TodoList';
import FilterButtons from './FilterButtons';

const styles = {
  app: {
    textAlign: 'center',
    border:"2px solid black",
    fontFamily: 'Arial',
    height:"100%",
    width:"100%",
  },
};

export default function TodoItem() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAdd = () => {
    if (task.trim() === '') return;
    setTasks([...tasks,
      {
        id: Date.now(),
        text: task,
        completed: false,
        isEditing: false,
      },
    ]);
    setTask('');
  };

  const handleToggleDone = (id) => {
    setTasks(tasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const handleEditToggle = (id) => {
    setTasks(tasks.map((t) =>
      t.id===id?{...t,isEditing:!t.isEditing}:t));
  };
  const handleEditChange=(id, newText)=>{
    setTasks(tasks.map((t)=>
      t.id === id?{...t, text:newText}:t));
  };
  const filteredTasks = tasks.filter(t => {
    if (filter==='active') return !t.completed;
    if (filter==='completed') return t.completed;
    return true;
  });
  return (
    <div style={styles.app}>
      <h1>To-Do List</h1>
      <TodoInput task={task} setTask={setTask} onAdd={handleAdd} />
      <TodoList
        tasks={filteredTasks}
        onToggleDone={handleToggleDone}
        onDelete={handleDelete}
        onEditToggle={handleEditToggle}
        onEditChange={handleEditChange}
      />
      <FilterButtons filter={filter} setFilter={setFilter} />
    </div>
  );
}
