const Task = require('../models/task.models')
const User = require('../models/user.models')

const fetchTasks = async (req, res) => {

  try {

    const tasks = await Task.find().populate('assigneeTo', 'name profilePic')

    res.json({
      status: 'OK',
      data: tasks
    })

  } catch(error) {

    res.json({
      status: 'FAILED',
      error
    })

  }

}

const createTask = async (req, res) => {

  try {

    const { taskTitle, taskDescription, assigneeTo, dueDate, tags, category, status, priority } = req.body

    const user = await User.findById(assigneeTo)

    if(!user) {

      return res.status(400).json({
        status: 'FAILED',
        message: 'Please assigned a valid member'
      })

    }

    if(taskTitle.length == 0 || taskDescription.length == 0 || assigneeTo.length == 0 || !dueDate || status.length == 0 || priority.length == 0) {

      return res.status(400).json({
        status: 'FAILED',
        message: 'Some fields are required'
      })

    }

    await Task.create({
      taskTitle,
      taskDescription,
      assigneeTo,
      dueDate,
      tags,
      category,
      status,
      priority,
    })

    res.json({
      status: 'OK',
      message: 'Task created successfully'
    })

  } catch (error) {

    
    res.json({
      status: 'FAILED',
      message: 'Something went wrong'
    })

  }

}

const updateTask = async (req, res) => {

  try {

    const { taskId } = req.params

    const { taskTitle, taskDescription, assigneeTo, dueDate, tags, category, status, priority } = req.body

    const task = await Task.findById(taskId)

    if(!task) {
      return res.status(400).json({
        status: 'FAILED',
        message: 'This task does not exist'
      })
    }

    if(taskTitle.length == 0 || taskDescription.length == 0 || assigneeTo.length == 0 || !dueDate || status.length == 0 || priority.length == 0) {

      return res.status(400).json({
        status: 'FAILED',
        message: 'Some fields are required'
      })

    }

    await Task.findByIdAndUpdate(taskId, { taskTitle, taskDescription, assigneeTo, dueDate, tags, category, status, priority })

    res.json({
      status: 'OK',
      message: 'Task updated successfully'
    })

  } catch(error) {

    res.json({
      status: 'FAILED',
      message: 'Something went wrong'
    })

  }

}

const deleteTask = async (req, res) => {

  try {

    const { taskId } = req.params

    const task = await Task.findById(taskId)

    if(!task) {

      return res.status(400).json({
        status: 'FAILED',
        message: 'Task not found'
      })

    }

    await Task.findByIdAndDelete(taskId)

    res.json({
      status: 'OK',
      message: 'Task deleted successfully!'
    })

  } catch (error) {

    res.json({
      status: 'FAILED',
      error
    })

  }

}

const fetchSingleTask = async (req, res) => {

  try {

    const { taskId } = req.params

    const task = Task.findById(taskId)

    res.json({
      status: 'OK',
      data: task
    })

  } catch(error) {

    res.json({
      status: 'FAILED',
      error
    })

  }

}

module.exports = {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
  fetchSingleTask,
}