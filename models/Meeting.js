const mongoose = require("mongoose");

const participantSchema = new mongoose.Schema({
  name: String,
  hourlyRate: Number,
});

const meetingSchema = new mongoose.Schema(
  {
    agenda: {
      type: String,
      required: true,
    },

    duration: {
      type: Number,
      required: true,
    },

    totalCost: {
      type: Number,
      required: true,
    },

    participants: [participantSchema],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Meeting",
  meetingSchema
);