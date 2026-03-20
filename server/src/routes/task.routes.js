const express = require('express')
const router = express.Router()

const isUserLoggedIn = require('../middlewares/auth.middleware') 

const {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
  fetchSingleTask,
} = require('../controllers/task.controllers')

router.get('/tasks', isUserLoggedIn, fetchTasks)

router.post('/tasks', isUserLoggedIn, createTask)

router.patch('/task/:taskId', isUserLoggedIn, updateTask)

router.delete('/task/:taskId', isUserLoggedIn, deleteTask)

router.get('/task/:taskId', isUserLoggedIn, fetchSingleTask)


module.exports = router