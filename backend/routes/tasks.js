const express = require('express');
const Router = express.Router();
const Task = require('../models/Task'); // ✅ Capitalized model

// --------------------
// 📘 GET all tasks
// --------------------
Router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --------------------
// ➕ POST a new task
// --------------------
Router.post('/', async (req, res) => {
  try {
    const newTask = new Task(req.body);
    const saved = await newTask.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// --------------------
// ✏️ PUT (Update) a task by ID
// --------------------
Router.put('/:id', async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedTask);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// --------------------
// 🗑️ DELETE a task by ID
// --------------------
Router.delete('/:id', async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);
    res.json(deletedTask);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = Router;
