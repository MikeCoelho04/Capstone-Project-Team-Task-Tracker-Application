const multer = require('multer')
const path = require('path')

const storage = multer.diskStorage({

  destination: function(req, res, cb) {
    cb(null, 'assets/uploads/profilePictures')
  },

  filename: function(req, file, cb) {

    const { name } = req.body

    const ext = path.extname(file.originalname)

    const newName = name + '-' + Date.now() + ext

    cb(null, newName)

  }

})

const upload = multer({storage: storage})

module.exports = upload