const mongoose = require("mongoose");

const recordSchema = new mongoose.Schema({
  reservationId: { type: String, required: true },
  riderId: { type: String, required: true },
  dockLocation: String,
  duration: String,
  status: String
});

module.exports = mongoose.model("Record", recordSchema);