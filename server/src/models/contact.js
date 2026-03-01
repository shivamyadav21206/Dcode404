const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String },
  email: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  country: { type: String },
  message: { type: String }
});

module.exports = mongoose.model("contact", contactSchema);
