// import React, { useState } from 'react';

// function App() {
//   const [todos, setTodos] = useState([]);
//   const [input, setInput] = useState('');
//   const [editIndex, setEditIndex] = useState(null);
//   const [editText, setEditText] = useState('');

//   const addTodo = () => {
//     if (input.trim()) {
//       setTodos([...todos, input]);
//       setInput('');
//     }
//   };

//   const startEdit = (index) => {
//     setEditIndex(index);
//     setEditText(todos[index]);
//   };

//   const saveEdit = () => {
//     const newTodos = [...todos];
//     newTodos[editIndex] = editText;
//     setTodos(newTodos);
//     setEditIndex(null);
//   };

//   const deleteTodo = (index) => {
//     setTodos(todos.filter((_, i) => i !== index));
//   };

//   return (
//     <div>
//       <h1>Todo List</h1>
      
//       <div>
//         <input
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
         
//         />
//         <button onClick={addTodo}>Add</button>
//       </div>

//       <ul>
//         {todos.map((todo, index) => (
//           <li key={index}>  {todo}
//             {editIndex === index ? (
//               <>
//                 <input
//                   value={editText}
//                   onChange={(e) => setEditText(e.target.value)}
//                 />
//                 <button onClick={saveEdit}>Save</button>
//               </>
//             ) : (
//               <>
              
//                 <button onClick={() => startEdit(index)}>Edit</button>
//                 <button onClick={() => deleteTodo(index)}>Delete</button>
//               </>
//             )}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;



// with backend integration
// App.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState('');

  const backendURL = 'http://localhost:5000/todos';

  // Fetch all todos on component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await axios.get(backendURL);
      setTodos(res.data);
    } catch (err) {
      console.error('Error fetching todos:', err);
    }
  };

  // Add new todo
  const addTodo = async () => {
    if (!input.trim()) return;

    try {
      const res = await axios.post(backendURL, { text: input });
      setTodos([...todos, res.data]);
      setInput('');
    } catch (err) {
      console.error('Error adding todo:', err);
    }
  };

  // Start editing a todo
  const startEdit = (index) => {
    setEditIndex(index);
    setEditText(todos[index].text);
  };

  // Save edited todo
  const saveEdit = async () => {
    const todoId = todos[editIndex]._id;
    if (!editText.trim()) return;

    try {
      const res = await axios.put(`${backendURL}/${todoId}`, { text: editText });
      const updatedTodos = [...todos];
      updatedTodos[editIndex] = res.data;
      setTodos(updatedTodos);
      setEditIndex(null);
      setEditText('');
    } catch (err) {
      console.error('Error updating todo:', err);
    }
  };

  // Delete a todo
  const deleteTodo = async (index) => {
    const todoId = todos[index]._id;

    try {
      await axios.delete(`${backendURL}/${todoId}`);
      setTodos(todos.filter((_, i) => i !== index));
    } catch (err) {
      console.error('Error deleting todo:', err);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: 'auto' }}>
      <h1>Todo List</h1>

      {/* Add Todo */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter new todo"
          style={{ padding: '8px', width: '70%' }}
        />
        <button
          onClick={addTodo}
          style={{ padding: '8px 12px', marginLeft: '10px' }}
        >
          Add
        </button>
      </div>

      {/* Todo List */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map((todo, index) => (
          <li key={todo._id} style={{ marginBottom: '10px' }}>
            {editIndex === index ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  style={{ padding: '6px', width: '60%' }}
                />
                <button onClick={saveEdit} style={{ marginLeft: '10px', padding: '6px 10px' }}>
                  Save
                </button>
                <button
                  onClick={() => setEditIndex(null)}
                  style={{ marginLeft: '5px', padding: '6px 10px' }}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span>{todo.text}</span>
                <button
                  onClick={() => startEdit(index)}
                  style={{ marginLeft: '10px', padding: '4px 8px' }}
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteTodo(index)}
                  style={{ marginLeft: '5px', padding: '4px 8px' }}
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;






