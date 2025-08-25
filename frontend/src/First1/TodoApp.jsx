import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TodoApp = () => {
  const [todos, setTodos] = useState([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  

  // Backend URL - Change this if your backend runs on different port
  const API_URL = 'http://localhost:3001/api/todos';

  // Fetch todos from backend
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(API_URL);
      setTodos(response.data);
      console.log('Todos fetched successfully:', response.data);
    } catch (error) {
      console.error('Error fetching todos:', error);
      setError('Failed to load todos. Make sure backend is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  // Add new todo
  const addTodo = async () => {
    if (inputText.trim() === '') {
      alert('Please enter a todo item');
      return;
    }

    try {
      setError(null);
      const response = await axios.post(API_URL, {
        text: inputText
      });
      setTodos([response.data, ...todos]);
      setInputText('');
      console.log('Todo added successfully:', response.data);
    } catch (error) {
      console.error('Error adding todo:', error);
      setError('Failed to add todo. Check backend connection.');
    }
  };

  // Toggle todo completion
  const toggleTodo = async (id, completed) => {
    try {
      setError(null);
      const response = await axios.put(`${API_URL}/${id}`, {
        completed: !completed
      });
      setTodos(todos.map(todo => 
        todo._id === id ? response.data : todo
      ));
    } catch (error) {
      console.error('Error updating todo:', error);
      setError('Failed to update todo.');
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      try {
        setError(null);
        await axios.delete(`${API_URL}/${id}`);
        setTodos(todos.filter(todo => todo._id !== id));
      } catch (error) {
        console.error('Error deleting todo:', error);
        setError('Failed to delete todo.');
      }
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  return (
    <div className="todo-app">
      <div className="todo-container">
        <h1>Simple To-Do List</h1>
        
        {/* Connection Status */}
        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={fetchTodos} className="retry-btn">Retry Connection</button>
          </div>
        )}
        
        {/* Add Todo Section */}
        <div className="add-todo">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter a new todo..."
            className="todo-input"
            disabled={loading}
          />
          <button onClick={addTodo} className="add-btn" disabled={loading}>
            {loading ? 'Loading...' : 'Add'}
          </button>
        </div>

        {/* Loading */}
        {loading && <p className="loading">Loading todos...</p>}

        {/* Todo List */}
        <div className="todo-list">
          {!loading && todos.length === 0 && !error ? (
            <p className="no-todos">No todos yet. Add one above!</p>
          ) : (
            todos.map((todo) => (
              <div key={todo._id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <div className="todo-content">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo._id, todo.completed)}
                    className="todo-checkbox"
                  />
                  <span className="todo-text">{todo.text}</span>
                </div>
                <button 
                  onClick={() => deleteTodo(todo._id)} 
                  className="delete-btn"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

        {/* Statistics */}
        {todos.length > 0 && (
          <div className="todo-stats">
            <p>Total: {todos.length} | Completed: {todos.filter(t => t.completed).length} | Pending: {todos.filter(t => !t.completed).length}</p>
          </div>
        )}
        
        {/* Connection Help */}
        <div className="connection-help">
          <small>
            Backend should be running on: <code>http://localhost:5000</code><br/>
            Frontend accessible at: <code>http://localhost:3001</code>
          </small>
        </div>
      </div>
    </div>
  );
};

export default TodoApp;