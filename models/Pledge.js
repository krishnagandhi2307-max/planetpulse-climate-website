const mongoose = require('mongoose')

const pledgeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  pledge: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
})

module.exports = mongoose.model('Pledge', pledgeSchema)