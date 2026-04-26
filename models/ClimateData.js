const mongoose = require('mongoose')

const climateSchema = new mongoose.Schema({
  year: Number,
  co2: Number,
  tempAnomaly: Number,
  seaLevel: Number
})

const ClimateData = mongoose.model('ClimateData', climateSchema)

module.exports = ClimateData