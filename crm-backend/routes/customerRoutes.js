const express = require("express");
const router = express.Router();
const Customer = require("../models/Customer");
const User = require("../models/User");

// Create Customer
router.post("/", async (req, res) => {
  try {
    const customer = await Customer.create(req.body);
    res.json(customer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all Customers
router.get("/", async (req, res) => {
  try {
    const customers = await Customer.find().populate("assignedTo", "name role");
    res.json(customers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update Customer (status / assignedTo)
router.put("/:id", async (req, res) => {
  try {
    const updated = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate("assignedTo", "name role");
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete Customer
router.delete("/:id", async (req, res) => {
  try {
    await Customer.findByIdAndDelete(req.params.id);
    res.json({ message: "Customer deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

console.log("Customer routes loaded");

router.get("/team-members/all", async (req, res) => {
  console.log("Team members route called"); // <--- check if this prints
  try {
    const teamMembers = await User.find({ role: { $in: ["Team Member", "CRM Manager"] } });
    res.json(teamMembers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



module.exports = router;
