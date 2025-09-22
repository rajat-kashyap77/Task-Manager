import React from 'react';

const styles = {
  filterButtons: {
    marginTop: '20px',
  },
  button: {
    padding: '6px 12px',
    fontSize: '14px',
    cursor: 'pointer',
    marginLeft: '5px',
    backgroundColor: 'grey',
  },
  PendingFilter: {
    fontWeight: 'bold',
    backgroundColor: '#f0f0f0',
  },
};
export default function FilterButtons({filter,setFilter }) {
  return (
    <div style={styles.filterButtons}>
      <button
        onClick={() => setFilter('all')}
        style={{...styles.button,...(filter === 'all'?styles.activeFilter:{}),
        }}>All</button>
      <button
        onClick={() => setFilter('active')}
        style={{...styles.button,...(filter === 'Pending'?styles.PendingFilter:{}),
        }}>Pending</button>
      <button
        onClick={() => setFilter('completed')}
        style={{...styles.button,...(filter==='completed'?styles.activeFilter:{}),
        }}>Completed</button>
    </div>
  );
}
