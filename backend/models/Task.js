const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  todotask : { type: String, required: true },
  completed : { type: Boolean, default : false}
  
});

module.exports = mongoose.model("Task", taskSchema);
