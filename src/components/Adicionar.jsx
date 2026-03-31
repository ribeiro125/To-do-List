import { useState } from 'react';

export function Adicionar() {
  const [task, setTask] = useState([]);
  const [newtask, setNewTask] = useState('');

  function addtask(e) {
    e.preventDefault();
    if (newtask.trim() === '') return;


    const newTaskObject = {
      text: newtask,
      completed: false
    };

    setTask([...task, newTaskObject]);
    setNewTask('');
  }

  function toggleTask(index) {
    const novaLista = task.map((item, i) => {
      if (i === index) {
        return { ...item, completed: !item.completed };
      }
      return item;
    });
    setTask(novaLista);
  }

  function deletetask(index) {
    const novaLista = task.filter((_, i) => i !== index);
    setTask(novaLista);
  }

  return (
    <div className="container">
      <h1>To-Do List</h1>

      <form onSubmit={addtask} className="input-area">
        <input
          type="text"
          placeholder="Digite a sua tarefa"
          value={newtask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button type="submit" className="add-btn">
          Adicionar
        </button>
      </form>

      {task.map((item, index) => (
        <div className="task" key={index}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input 
              type="checkbox" 
              checked={item.completed} 
              onChange={() => toggleTask(index)} 
            />
            <span style={{ textDecoration: item.completed ? 'line-through' : 'none' }}>
              {item.text}
            </span>
          </div>

          <button className="delete-btn" onClick={() => deletetask(index)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
