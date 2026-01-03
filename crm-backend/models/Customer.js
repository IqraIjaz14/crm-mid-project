const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: String,
  phone: String,
  status: {
    type: String,
    enum: ["New", "Contacted", "In Progress", "Closed"],
    default: "New"
  },
  assignedTo: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User" // link to team members
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Customer", customerSchema);
