const mongoose = require("mongoose");

const missionSchema = new mongoose.Schema({
  missionName: {
    type: String,
    required: true,
  },
  destination: {
    type: String,
    required: true,
  },
  launchYear: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("Mission", missionSchema);