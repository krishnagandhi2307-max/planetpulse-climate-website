const express = require('express')
const router = express.Router()
const ClimateData = require('../models/ClimateData')
const Pledge = require('../models/Pledge')

router.get('/climate', async (req, res) => {
  try {
    const data = await ClimateData.find().sort({ year: 1 })
    res.json(data)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.post('/pledge', async (req, res) => {
  try {
    const pledge = new Pledge(req.body)
    await pledge.save()
    res.status(201).json({ message: 'Pledge saved!' })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

module.exports = router