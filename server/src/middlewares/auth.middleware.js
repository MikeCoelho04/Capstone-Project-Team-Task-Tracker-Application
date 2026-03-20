const jwt = require('jsonwebtoken')

const isUserLoggedIn = (req, res, next) => {

  try {

    const token = req.cookies?.token

    if(!token) {
      return res.status(401).json({
        status: 'FAILED',
        message: 'Please login first'
      })
    }

    const { _id } = jwt.verify(token, process.env.JWT_SECRET)

    req._id = _id

    next()

  } catch (error) {

  }

}

module.exports = isUserLoggedIn