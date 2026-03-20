const express = require('express')
const router = express.Router()
const upload = require('../middlewares/uploadPhoto')

const isUserLoggedIn = require('../middlewares/auth.middleware')

const {
  fetchUsers,
  fetchMe,
  createUser,
  loginUser,
  userLogout,
  updateUser,
  deleteUser,
  fetchSingleUser,
} = require('../controllers/user.controllers')

router.get('/users', isUserLoggedIn, fetchUsers)

router.get('/users/me', isUserLoggedIn, fetchMe)

router.post('/users', upload.single('profilePic'), createUser)

router.post('/login', loginUser)

router.post('/logout', isUserLoggedIn, userLogout)

router.get('/login/check', isUserLoggedIn, (req, res) => {
  res.json({
    authenticated: true,
    userId: req._id
  })
})

router.patch('/users/:userId', isUserLoggedIn, updateUser)

router.delete('/users/:userId', isUserLoggedIn, deleteUser)

router.get('/users/:userId', isUserLoggedIn, fetchSingleUser)

module.exports = router