import React from 'react';

const styles = {
  container: { marginBottom: '20px' },
  input: {
    padding: '10px',
    width: '250px',
    fontSize: '16px',
    marginRight: '10px',
  },
  button: {
    padding: '6px 12px',
    fontSize: '14px',
    cursor: 'pointer',
    backgroundColor: 'grey',
  },
};
export default function TodoInput({ task, setTask, onAdd }) {
  return(
    <div style={styles.container}>
      <input
        type="text"
        value={task}
        placeholder="Enter a task"
        onChange={(e)=>setTask(e.target.value)}
        style={styles.input}/>
      <button onClick={onAdd} style={styles.button}>Add</button>
    </div>
  );
}
