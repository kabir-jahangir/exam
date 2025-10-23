const express = require('express')
const productRoute = express.Router()
const {add_category, upload_product} = require('../../controllers/productController')
const multer = require('multer')
const upload = multer({dest:'uploads/'})


productRoute.post('/addCategory', upload.single('categoryImage'), add_category)
productRoute.post('/uploadProduct' , upload_product)


module.exports = productRoute

