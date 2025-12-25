import db from "../models/index.js";
const { Resource } = db;

// Add a resource to a ward
export const createResource = async (req, res) => {
  try {
    const { name, type, quantity, wardId } = req.body;

    if (!name || !type || !quantity || !wardId) {
      return res.status(400).json({
        message: "All fields (name, type, quantity, wardId) are required"
      });
    }

    const resource = await Resource.create({
      name,
      type,
      quantity,
      available: quantity,
      wardId
    });

    res.status(201).json({
      message: "Resource added successfully",
      resource
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add resource",
      error: error.message
    });
  }
};

// Get resources for a ward
export const getResourcesByWard = async (req, res) => {
  try {
    const { wardId } = req.params;

    const resources = await Resource.findAll({
      where: { wardId }
    });

    res.status(200).json(resources);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch resources",
      error: error.message
    });
  }
};
