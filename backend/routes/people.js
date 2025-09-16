const express = require('express')
const router = express.Router()
const people = require('../data/people.json')

router.get('/get-people-list', (req, res) => {
  // For compatibility with README note: provide location with escaped commas
  const data = people.map(p => ({ ...p, location: (p.location || '').replace(/,/g, '\\,') }))
  res.json({ people: data })
})

module.exports = router
