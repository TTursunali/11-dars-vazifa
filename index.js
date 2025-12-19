
// import express
const express = require('express');
const cors = require('cors');

// data todos.js import
const todos = require('./data/todos');

// app
const app = express();

// port
const PORT = 8080;

// MIDDLEWARES
app.use(cors()); // 🔥 CORS MUAMMOSINI HAL QILADI
app.use(express.json());

// oddiy get
app.get('/', (req, res) => {
  res.send('TODO-ishlamoqda');
});

// get todos
app.get('/todos', (req, res) => {
  res.json(todos);
});

// get todos with id
app.get('/todos/:id', (req, res) => {
  let todoId = Number(req.params.id);
  const findTodo = todos.find((t) => t.id === todoId);

  if (!findTodo) {
    return res.status(404).json({ message: 'Todo topilmadi', status: 404 });
  }

  res.json(findTodo);
});

// post todo
app.post('/todos', (req, res) => {
  const { title } = req.body;

  if (!title)
    return res.status(400).json({
      message: 'title majburiy',
      status: 400,
    });

  const newTodo = {
    id: todos.length ? todos[todos.length - 1].id + 1 : 1,
    title: title.trim(),
    completed: false,
  };

  todos.push(newTodo);

  res.status(201).json({
    message: 'Success todo',
    todo: newTodo,
  });
});

// delete todo
app.delete('/todos/:id', (req, res) => {
  const todoId = Number(req.params.id);
  const index = todos.findIndex((todo) => todo.id === todoId);

  if (index === -1) {
    return res.status(404).json({
      message: 'Todo topilmadi',
      status: 404,
    });
  }

  const deletedTodo = todos[index];
  todos.splice(index, 1);

  res.json({
    message: "Todo muvaffaqiyatli o'chirildi",
    deletedTodo,
  });
});

// patch todo
app.patch('/todos/:id', (req, res) => {
  let todoId = Number(req.params.id);
  let todo = todos.find((t) => t.id === todoId);

  if (!todo) {
    return res.status(404).json({ message: 'Todo topilmadi' });
  }

  const { title, completed } = req.body;

  if (title !== undefined) {
    const cleanedTitle = title.trim();
    if (!cleanedTitle) {
      return res
        .status(400)
        .json({ message: 'Title bo‘sh bo‘lishi mumkin emas' });
    }
    todo.title = cleanedTitle;
  }

  if (completed !== undefined) {
    if (typeof completed !== 'boolean') {
      return res
        .status(400)
        .json({ message: 'Completed faqat true/false bo‘lishi kerak' });
    }
    todo.completed = completed;
  }

  res.json({
    message: 'Todo muvaffaqiyatli yangilandi',
    updatedTodo: todo,
  });
});

// not found
app.use((req, res) => {
  res.status(404).json({
    status: 404,
    message: 'Not Found Page',
    method: req.method,
    url: req.originalUrl,
  });
});

// server start
app.listen(PORT, () => {
  console.log(`Server http://localhost:${PORT} da ishlamoqda`);
});
