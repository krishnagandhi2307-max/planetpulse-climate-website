const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api', require('./routes/climate'))

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('✅ MongoDB Connected!')

    const ClimateData = require('./models/ClimateData')
    const count = await ClimateData.countDocuments()

    if (count === 0) {
      await ClimateData.insertMany([
        { year: 2000, co2: 369, tempAnomaly: 0.42, seaLevel: 0 },
        { year: 2005, co2: 380, tempAnomaly: 0.68, seaLevel: 25 },
        { year: 2010, co2: 390, tempAnomaly: 0.72, seaLevel: 48 },
        { year: 2015, co2: 401, tempAnomaly: 0.90, seaLevel: 70 },
        { year: 2020, co2: 413, tempAnomaly: 1.02, seaLevel: 91 },
        { year: 2024, co2: 422, tempAnomaly: 1.15, seaLevel: 105 },
      ])
      console.log('🌱 Demo data seeded!')
    }

    app.listen(process.env.PORT, () => {
      console.log(`🚀 Server running on port ${process.env.PORT}`)
    })
  })
  .catch(err => {
    console.log('❌ Error:', err.message)
  })