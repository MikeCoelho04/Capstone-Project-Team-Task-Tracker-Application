const User = require('../models/user.models')
const bcrypt = require('bcrypt')
const cookieParser = require('cookie-parser')
const jwt = require('jsonwebtoken')

const fetchUsers = async (req, res) => {

  try {  
    
    const users = await User.find()

    res.json({
      status: 'OK',
      data: users  
    })
    
  } catch(error) {
    console.log(error)
    res.json({
      error
    })
  }

}

const fetchMe = async (req, res) => {

  try {

    const user = await User.findById(req._id)

    if(!user) {
      return res.status(400).json({
        status: 'FAILED',
        message: 'User not found'
      })
    }

    res.json({
      status: 'OK',
      data: user,
    })


  } catch {
    
  }

}

const createUser = async (req, res) => {

  try {
    
    const { name, password, email, area } = req.body

    if(name.length == 0) {

      return res.status(400).json({
        status: 'FAILED',
        message: 'Name field is required'
      })

    }

    const nameInUse = await User.findOne({name})

    if(nameInUse) {

      return res.status(409).json({
        status: 'FAILED',
        message: 'This name is already in use. Please choose another one'
      })

    }

    if(password.length == 0) {

      return res.status(400).json({
        status: 'FAILED',
        message: 'Password field is required'
      })

    }

    if(password.length < 6 || !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d(?=.*[A-Za-z\d]))/.test(password)) {

      return res.status(400).json({
        status: 'FAILED',
        message: 'Password must have at least 6 characters, one uppercase letter, one lowercase letter, one number and a special character'
      })

    }

    if(email.length == 0) {

      return res.status(400).json({
        status: 'FAILED',
        message: 'Email field is required'
      })

    }

    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

      return res.status(400).json({
        status: 'FAILED',
        message: 'Please insert a valid email'
      })

    }

    const emailInUse = await User.findOne({email})

    if(emailInUse) {

      return res.status(409).json({
        status: 'FAILED',
        message: 'This email is already in use. Please choose another one'
      })

    }

    if(area.length == 0) {

      return res.status(400).json({
        status: 'FAILED',
        message: 'Area field is required'
      })

    }

    let profilePic

    if(req.file) {
      profilePic = `${req.file.filename}`
    } else {
      profilePic = ''
    }

    const encryptedPassword = await bcrypt.hash(password, 12)

    const user = await User.create({
      name,
      password: `${encryptedPassword}`,
      email,
      area,
      profilePic,
    })

    const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' })

    res.cookie('token', token, {httpOnly: true, maxAge: 60 * 60 * 1000})

    return res.status(201).json({
      status: 'OK',
      message: 'User create successfully!'
    })
  
  } catch (error) {

    console.log(error)

    res.status(500).json({
      status: 'FAILED',
      message: 'Something went wrong'
    })

  }

}

const loginUser = async (req, res) => {

  try {

    const { email, password } = req.body

    if(email.length == 0 || password.length == 0) {
      return res.status(400).json({
        status: 'OK',
        message: 'Email and password are required'
      })
    }

    const user = await User.findOne({ email })

    if(!user) {
      return res.status(401).json({
        status: 'Ok',
        message: 'Credentials invalid'
      })
    }

    const passwordsMatch = await bcrypt.compare(password, user.password)

    if(!passwordsMatch) {
      return res.status(401).json({
        status: 'Ok',
        message: 'Credentials invalid'
      })
    }

    const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' })

    res.cookie('token', token, {httpOnly: true, maxAge: 60 * 60 * 1000})

    res.json({
      status: 'OK',
      message: 'User loged in'
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      status: 'FAILED',
      message: 'Something went wrong'
    })

  }

}

const userLogout = async (req, res) => {

  try {

    const userId = req._id
  
    const user = await User.findById(userId)

    res.clearCookie('token')

    res.json({
      status: 'OK',
      message: `You logged out successfully`
    })

  } catch(error) {

    res.status(401).json({
      status: 'FAILED',
      message: 'Failed to logout'
    })

  }

}

const updateUser = async (req, res) => {

  try {  
    
    const { name, email, area, profilePic } = req.body

    const { userId } = req.params

    await User.findByIdAndUpdate(userId, {name, email, area, profilePic})
        
    res.json({
      status: 'OK',
      message: 'User update successfully!'
    })
  
  } catch (error) {

    res.josn({
      status: 'FAILED',
      error
    })

  }

}

const deleteUser = async (req, res) => {

  try {

    const { userId } = req.params

    await User.findByIdAndDelete(userId)

    res.json({
      status: 'OK',
      message: 'User deleted successfully!'
    })

  } catch(error) {
    res.json({
      status: 'FAILED',
      error
    })
  }

}

const fetchSingleUser = async (req, res) => {

  try {

    const { userId } = req.params

    const user = await User.findById(userId)

    res.json({
      status: 'OK',
      data: user
    })

  } catch (error) {

    res.json({
      status: 'FAILED',
      error
    })

  }

}

module.exports = {
  fetchUsers,
  fetchMe,
  createUser,
  loginUser,
  userLogout,
  updateUser,
  deleteUser,
  fetchSingleUser,
}