import db from "../models/index.js";
const { Ward } = db;

// Create a new ward
export const createWard = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Ward name is required" });
    }

    const ward = await Ward.create({ name });

    res.status(201).json({
      message: "Ward created successfully",
      ward
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create ward",
      error: error.message
    });
  }
};

// Get all wards
export const getAllWards = async (req, res) => {
  try {
    const wards = await Ward.findAll();
    res.status(200).json(wards);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch wards",
      error: error.message
    });
  }
};
