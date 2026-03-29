import { useState } from 'react';

export function Adicionar() {
  const [task, setTask] = useState([]);
  const [newtask, setNewTask] = useState('');

  function addtask(e) {
    e.preventDefault();
    if (newtask.trim() === '') return;

    setTask([...task, newtask]);
    setNewTask('');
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
          <span>{item}</span>
          <button className="delete-btn" onClick={() => deletetask(index)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
