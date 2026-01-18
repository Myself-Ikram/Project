const mongoose = require("mongoose");

const eventInfoSchema = new mongoose.Schema({
  title: String,
  description: String,
});

const EventInfo = mongoose.model("EventInfo", eventInfoSchema);

module.exports = EventInfo;
