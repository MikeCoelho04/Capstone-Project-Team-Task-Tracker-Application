const mongoose = require('mongoose')
const { Schema } = mongoose

const userShema = new Schema ({

  name: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  area: {
    type: String,
    required: true,
  },
  profilePic: {
    type: String,
  }

}, {
  timestamps: true,
})

const User = mongoose.model('User', userShema)

module.exports = User