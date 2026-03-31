//Importing necessary modules
const express = require("express");
const cors = require("cors");

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running");
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

// Scaffolding database

let todos = [{ id: 1, title: "Sample Todo", completed: false, userId: 1 }]; // This will act as our in-memory database for todo items
// export interface TodoModel {
//   id: number;
//   title: string;
//   completed: boolean;
//   userId: number;
// }

let idCounter = 2; // This will help us assign unique IDs to todo items

// Routes (CRUD) for todo items
app.get("/todos", (req, res) => {
  // Logic to get all todo items from the database
  res.json(todos);
});

app.get("/todos/:id", (req, res) => {
  // Logic to get a specific todo item by ID from the database
  const todo = todos.find((t) => t.id === parseInt(req.params.id));
  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }
  res.json(todo);
});

app.post("/todos", (req, res) => {
  // Logic to create a new todo item in the database
  const newTodo = {
    id: idCounter++,
    title: req.body.title,
    completed: req.body.completed ?? false,
    userId: req.body.userId,
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

app.put("/todos/:id", (req, res) => {
  // Logic to update a specific todo item in the database
  const todo = todos.find((t) => t.id === parseInt(req.params.id));
  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }
  todo.title = req.body.title ?? todo.title;
  todo.completed = req.body.completed ?? todo.completed;
  todo.userId = req.body.userId ?? todo.userId;
  res.json(todo);
});

app.delete("/todos/:id", (req, res) => {
  // Logic to delete a specific todo item from the database
  const todo = todos.find((t) => t.id === parseInt(req.params.id));
  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }
  const id = parseInt(req.params.id);
  todos = todos.filter((t) => t.id !== id);
  res.json({ message: "Todo deleted successfully" });
});
