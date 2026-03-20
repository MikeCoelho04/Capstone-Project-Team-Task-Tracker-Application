const mongoose = require('mongoose')
const { Schema } = mongoose

const tasksSchema = new Schema ({

  taskTitle: {
    type: String,
    required: true,
  },
  taskDescription: {
    type: String,
    required: true,
  }, 
  assigneeTo: {
    type: mongoose.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  dueDate: {
    type: String,
    required: true,
  },
  tags: {
    type: String,
  },
  category: {
    type: String,
  },
  status: {
    type: String,
    required: true,
    default: 'TO DO',
  },
  priority: {
    type: String,
    required: true,
    default: 'MEDIUM'
  },

}, {
  timestamps: true
})

const Task = mongoose.model('Task', tasksSchema)

module.exports = Task