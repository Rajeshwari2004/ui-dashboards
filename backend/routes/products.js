const express = require('express')
const router = express.Router()
const products = require('../data/products.json')

router.get('/get-products', (req, res) => {
  // return products data
  res.json({ products })
})

module.exports = router
