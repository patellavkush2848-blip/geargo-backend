const mongoose = require('mongoose');

const ActorSchema = new mongoose.Schema({
  name: String,
  role: String,
  exp: String,
  genre: String,
  location: String,
  rating: Number,
  projects: Number,
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Actor', ActorSchema);