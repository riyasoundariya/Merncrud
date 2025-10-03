const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    match: [/^[A-Za-z]+$/, "Only alphabets allowed"]
  },
  age: {
    type: Number,
    required: true,
    min: 1,
    max: 120
  },
  email: {
    type: String,
    required: true,
    match: [/^[a-zA-Z0-9._%+-]+@gmail\.com$/, "Only Gmail allowed"]
  }
});

module.exports = mongoose.model("User", userSchema);
