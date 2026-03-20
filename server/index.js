const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const cors = require('cors')
const cookieParser = require('cookie-parser')

dotenv.config()
const app = express()

app.use(cookieParser())
app.use(express.urlencoded({ extended: true }))
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}))
app.use(express.json())
app.use(
  "/assets/uploads/profilePictures",
  express.static("assets/uploads/profilePictures")
);

const userRoutes = require('./src/routes/user.routes')
const tasksRoutes = require('./src/routes/task.routes')

app.use('/', userRoutes)
app.use('/', tasksRoutes)

app.get('/', (req, res) => {
  res.send('/ page')
})

mongoose.connect(process.env.API_URL)
  .then(
    app.listen(3000, (req, res) => {
      console.log('Server is up')
    })
  )
