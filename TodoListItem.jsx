import React from 'react';
const styles = {
  listItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '8px',
    borderBottom: '1px solid #ccc',
  },
  completed: {
    textDecoration: 'line-through',
    color: 'gray',
  },
  inputEdit: {
    padding: '5px',
    fontSize: '14px',
    width: '200px',
  },
  buttonGroup: {
    display: 'flex',
    gap: '5px',
  },
  button: {
    padding: '6px 12px',
    fontSize: '14px',
    cursor: 'pointer',
    backgroundColor: 'grey',
  },
};
export default function TodoListItem({task,onToggleDone,onDelete,onEditToggle,onEditChange,}) {
  return (
    <li style={styles.listItem}>
      {task.isEditing?(
        <input
          type="text"
          value={task.text}
          onChange={(e)=> onEditChange(task.id, e.target.value)}
          onKeyDown={(e)=> {
            if (e.key==='Enter') onEditToggle(task.id);
          }}
          style={styles.inputEdit}
        />
      ):(
        <span style={task.completed?styles.completed:{}}>
          {task.text}
        </span>
      )}

      <div style={styles.buttonGroup}>
        <button onClick={() => onEditToggle(task.id)} style={styles.button}>
          {task.isEditing?'Save':'Edit'}
        </button>
        <button onClick={() => onToggleDone(task.id)} style={styles.button}>
          {task.completed?'Undo':'Done'}
        </button>
        <button onClick={() => onDelete(task.id)} style={styles.button}>Delete</button>
      </div>
    </li>
  );
}
