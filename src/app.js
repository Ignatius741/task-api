const express = require('express');
const { validateTitle, createStore } = require('./tasks');

function createApp() {
  const app = express();
  const store = createStore();
  app.use(express.json());

  app.get('/health', (req, res) => {
   res.json({ status: 'ok', message: 'video demo', version: process.env.GIT_SHA || 'local' });
  });

  app.get('/tasks', (req, res) => res.json(store.list()));

  app.post('/tasks', (req, res) => {
    const title = req.body?.title;
    const error = validateTitle(title);
    if (error) return res.status(400).json({ error });
    res.status(201).json(store.add(title));
  });

  return app;
}

module.exports = { createApp };
