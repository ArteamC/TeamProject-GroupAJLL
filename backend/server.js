// Load the libraries and create the app
const express = require('express')
const cors = require('cors')

const app = express()
const PORT = 3000

// cors lets the Vue app (another port) call this API
app.use(cors())
// Lets the server read JSON sent in request bodies
app.use(express.json())

const PRIORITIES = ['low', 'medium', 'high']

// Tasks are stored in memory (they reset when the server restarts)
let tasks = [
  { id: 1, title: 'Set up the team repository', priority: 'high', done: true },
  { id: 2, title: 'Build the Vue front-end', priority: 'medium', done: false },
  { id: 3, title: 'Write the README', priority: 'low', done: false },
]
let nextId = 4

// Finds a task from the :id of the URL (undefined if it does not exist)
function findTask(req) {
  return tasks.find((t) => t.id === Number(req.params.id))
}

// GET /api/tasks : all tasks, optionally filtered with ?status=done or ?status=pending
app.get('/api/tasks', (req, res) => {
  const { status } = req.query
  let result = tasks
  if (status === 'done') result = tasks.filter((t) => t.done)
  if (status === 'pending') result = tasks.filter((t) => !t.done)
  res.json(result)
})

// GET /api/stats : numbers for the statistics page
app.get('/api/stats', (req, res) => {
  const done = tasks.filter((t) => t.done).length
  const byPriority = {}
  PRIORITIES.forEach((p) => {
    byPriority[p] = tasks.filter((t) => t.priority === p).length
  })
  res.json({ total: tasks.length, done, pending: tasks.length - done, byPriority })
})

// GET /api/tasks/:id : one task
app.get('/api/tasks/:id', (req, res) => {
  const task = findTask(req)
  if (!task) return res.status(404).json({ error: 'Task not found' })
  res.json(task)
})

// POST /api/tasks : create a task from { "title": "...", "priority": "high" }
app.post('/api/tasks', (req, res) => {
  const { title, priority = 'medium' } = req.body || {}
  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'A title is required' })
  }
  if (!PRIORITIES.includes(priority)) {
    return res.status(400).json({ error: 'Priority must be low, medium or high' })
  }
  const task = { id: nextId++, title: title.trim(), priority, done: false }
  tasks.push(task)
  res.status(201).json(task)
})

// PATCH /api/tasks/:id : change one or more fields (title, priority, done)
app.patch('/api/tasks/:id', (req, res) => {
  const task = findTask(req)
  if (!task) return res.status(404).json({ error: 'Task not found' })

  const { title, priority, done } = req.body || {}
  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: 'The title cannot be empty' })
    }
    task.title = title.trim()
  }
  if (priority !== undefined) {
    if (!PRIORITIES.includes(priority)) {
      return res.status(400).json({ error: 'Priority must be low, medium or high' })
    }
    task.priority = priority
  }
  if (done !== undefined) {
    if (typeof done !== 'boolean') {
      return res.status(400).json({ error: 'done must be true or false' })
    }
    task.done = done
  }
  res.json(task)
})

// DELETE /api/tasks/:id : delete a task
app.delete('/api/tasks/:id', (req, res) => {
  const task = findTask(req)
  if (!task) return res.status(404).json({ error: 'Task not found' })
  tasks = tasks.filter((t) => t.id !== task.id)
  res.json(task)
})

// Any other URL
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

// Error handler: returns JSON instead of an HTML error page
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON in request body' })
  }
  res.status(500).json({ error: 'Internal server error' })
})

app.listen(PORT, () => {
  console.log('Task Manager API running at http://127.0.0.1:' + PORT)
})