import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTask, deleteTask } from '../store';
import '../index.css';

const ToDo = () => {
    const [input, setInput] = useState('');
    const tasks = useSelector((state) => state.tasks); 
    const dispatch = useDispatch();

    const handleAddTask = (e) => {
        e.preventDefault();
        if (input.trim()) {
            dispatch(addTask(input.trim()));
            setInput('');
        }
    };

    return (
        <div className="ToDo-container">
            <h1>📝 To Do List</h1>
            <form onSubmit={handleAddTask}>
                <input
                    type="text"
                    id="taskInput"
                    placeholder="Enter a task..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <button id="addBtn" type="submit">Add</button>
            </form>
            <ul id="taskList">
                {tasks.map((task) => (
                    <li key={task.id}>
                        {task.name}
                        <button onClick={() => dispatch(deleteTask(task.id))}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ToDo;