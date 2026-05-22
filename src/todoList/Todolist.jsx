import { useState } from "react";
import './Todolist.css';

function TodoList() {
  const [tasks, setTasks] = useState({
    work: [],
    home: [],
    another: []
  });
  
  const [inputs, setInputs] = useState({
    work: '',
    home: '',
    another: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputs(prev => ({ ...prev, [name]: value }));
  };

  const addTask = (category) => {
    if(inputs[category].trim() === '') return;

    const newTasks = {
        id: Date.now(),
        text: inputs[category],
        completed: false
    }

    setTasks(prev => ({...prev, [category]: [...prev[category], newTasks]}));
    setInputs(prev =>({...prev, [category]: ''}));
  };

  const deleteTask = (category, id) => {
    setTasks(prev => ({...prev, [category]: prev[category].filter(task => task.id !== id)}));
  };

  const toggleTask = (category, id) => {
    setTasks(prev => ({
      ...prev,
      [category]: prev[category].map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    }));
  };

  return (
    <div> 
        <h1>ToDo List</h1> 
        <hr />
        <div className="container">
            
            <div className="category">
                <div className="todo-form">
                    <input 
                      type="text" name="work" placeholder="Work" 
                      value={inputs.work} onChange={handleInputChange} 
                    />
                    <button type="submit" onClick={() => addTask('work')}>Add</button>
                </div>
                <div className="todo-list">
                    {tasks.work.length === 0 && <p>Empty...</p>}
                    {tasks.work.map((task) => (
                        <div key={task.id} className={task.completed ? "todo-item completed" : "todo-item"}>
                            <span 
                              className={task.completed ? "todo-text completed" : "todo-text"}
                              onClick={() => toggleTask('work', task.id)}
                            >
                              {task.text} 
                            </span>
                            <button className="delete-btn" onClick={() => deleteTask('work', task.id)}>-</button>
                        </div>
                    ))}
                </div>
            </div>

            <div className="category">
                <div className="todo-form">
                    <input 
                      type="text" name="home" placeholder="Home" 
                      value={inputs.home} onChange={handleInputChange} 
                    />
                    <button type="submit" onClick={() => addTask('home')}>Add</button>
                </div>
                <div className="todo-list">
                    {tasks.home.length === 0 && <p>Empty...</p>}
                    {tasks.home.map((task) => (
                        <div key={task.id} className={task.completed ? "todo-item completed" : "todo-item"}>
                            <span 
                              className={task.completed ? "todo-text completed" : "todo-text"}
                              onClick={() => toggleTask('home', task.id)}
                            >
                              {task.text} 
                            </span>
                            <button className="delete-btn" onClick={() => deleteTask('home', task.id)}>-</button>
                        </div>
                    ))}
                </div>
            </div>

            <div className="category">
                <div className="todo-form">
                    <input 
                      type="text" name="another" placeholder="Another" 
                      value={inputs.another} onChange={handleInputChange} 
                    />
                    <button type="submit" onClick={() => addTask('another')}>Add</button>
                </div>
                <div className="todo-list">
                    {tasks.another.length === 0 && <p>Empty...</p>}
                    {tasks.another.map((task) => (
                        <div key={task.id} className={task.completed ? "todo-item completed" : "todo-item"}>
                            <span 
                              className={task.completed ? "todo-text completed" : "todo-text"}
                              onClick={() => toggleTask('another', task.id)}
                            >
                              {task.text} 
                            </span>
                            <button className="delete-btn" onClick={() => deleteTask('another', task.id)}>-</button>
                        </div>
                    ))}
                </div>
            </div>

        </div>     
    </div>
    );
}

export default TodoList;