import React from 'react';
import TodoListItem from './TodoListItem';
const styles = {
  list: {
    listStyle: 'none',
    padding: 0,
    maxWidth: '500px',
    margin: '0 auto',
    border:"2px solid black",
  },
};
export default function TodoList({tasks,onToggleDone,onDelete,onEditToggle,onEditChange,}){
  return (
    <ul style={styles.list}>
      {tasks.map((task) => (
        <TodoListItem
          key={task.id}
          task={task}
          onToggleDone={onToggleDone}
          onDelete={onDelete}
          onEditToggle={onEditToggle}
          onEditChange={onEditChange}
        />
      ))}
    </ul>
  );
}
