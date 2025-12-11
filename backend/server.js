// const express=require("express")
// const app=express()

// app.get("/",(req,res)=>{
//   res.send("home page")
// })
// app.get("/login",(req,res)=>{
//   res.send("login page")
// })

// app.listen (3000,()=>{
//   console.log("server is running on port http://localhost:3000")
// })

// // WITH PPROFILE NAME 
// const express = require('express');
// const app = express();

// app.get('/user/:name', (req, res) => {
//   const userName = req.params.name;
//   res.send(`Hello, ${userName}! Welcome to your profile.`);
// });

// app.listen(3000, () => {
//   console.log('Server running on http://localhost:3000');
// });


// //PRINT THE JSON DATA
// const express = require('express');
// const app = express();

// app.get('/', (req, res) => {
//   res.json({ message: 'Welcome to my Node.js API!', status: 'success' });
// });

// app.listen(3000, () => {
//   console.log('Server running on http://localhost:3000');
// });



// const express = require('express');
// const app = express();

// app.use(express.json());

// let users = [
//   { id: 1, name: 'aara' },
//   { id: 2, name: 'thara' }
// ];


// app.get('/users', (req, res) => {
//   res.json(users);
// });


// app.post('/users', (req, res) => {
//   const user = { id: users.length + 1, name: req.body.name };
//   users.push(user);
//   res.json(user);
// });


// app.put('/users/:id', (req, res) => {
//   const user = users.find(u => u.id == req.params.id);
//   if (user) {
//     user.name = req.body.name;
//     res.json(user);
//   } else {
//     res.status(404).json({ message: 'User not found' });
//   }
// });


// app.delete('/users/:id', (req, res) => {
//   users = users.filter(u => u.id != req.params.id);
//   res.json({ message: 'User deleted' });
// });

// app.listen(3000, () => console.log('Server running on http://localhost:3000'));


// const express = require("express");
// const mongoose = require("mongoose");


// const app = express();
// app.use(express.json());


// // Connect to MongoDB
// mongoose.connect("mongodb://127.0.0.1:27017/crud_db")
//     .then(() => console.log("MongoDB Connected"))
//     .catch(err => console.log(err));

// // Schema & Model
// const UserSchema = new mongoose.Schema({
//     name: String,
//     email: String,
    
// });

// const User = mongoose.model("User", UserSchema);


// // Create (POST)
// app.post("/users", async (req, res) => {
//     try {
//         const user = await User.create(req.body);
//         res.json(user);
//     } catch (err) {
//         res.status(500).json(err);
//     }
// });

// // Read All (GET)
// app.get("/users", async (req, res) => {
//     const users = await User.find();
//     res.json(users);
// });

// // Read One (GET by ID)
// app.get("/users/:id", async (req, res) => {
//     const user = await User.findById(req.params.id);
//     res.json(user);
// });

// // Update (PUT)
// app.put("/users/:id", async (req, res) => {
//     const user = await User.findByIdAndUpdate(
//         req.params.id,
//         req.body,
//         { new: true }
//     );
//     res.json(user);
// });

// // Delete (DELETE)
// app.delete("/users/:id", async (req, res) => {
//     await User.findByIdAndDelete(req.params.id);
//     res.json({ message: "User deleted" });
// });

// // Start Server
// app.listen(5000, () => {
//     console.log("Server running at: http://localhost:5000");
// });


// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:3000', // adjust if your React runs on a different port
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/todoApp', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Todo Schema
const todoSchema = new mongoose.Schema({
  text: { type: String, required: true },
});

const Todo = mongoose.model('Todo', todoSchema);

// Routes

// Get all todos
app.get('/todos', async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a new todo
app.post('/todos', async (req, res) => {
  try {
    const newTodo = new Todo({ text: req.body.text });
    await newTodo.save();
    res.status(201).json(newTodo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update a todo
app.put('/todos/:id', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ message: 'Todo not found' });

    todo.text = req.body.text;
    await todo.save();
    res.json(todo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete a todo
app.delete('/todos/:id', async (req, res) => {
  try {
    const deletedTodo = await Todo.findByIdAndDelete(req.params.id);
    if (!deletedTodo) return res.status(404).json({ message: 'Todo not found' });

    res.json({ message: 'Todo deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Start server
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
