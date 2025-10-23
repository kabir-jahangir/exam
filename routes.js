const express = require('express')
const productRoute = require('./api/productApi')
const route = express.Router()


route.use('/products', productRoute)
route.use('/productDetails',productRoute)


module.exports = route