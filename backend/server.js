const express = require('express')
const cors = require('cors')
const productsRoute = require('./routes/products')
const peopleRoute = require('./routes/people')
const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

app.use('/', productsRoute)
app.use('/', peopleRoute)

app.get('/', (req, res) => {
  res.json({ ok: true, message: 'UI Dashboards Backend' })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
