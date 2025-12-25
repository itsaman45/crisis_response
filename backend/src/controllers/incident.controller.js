import db from "../models/index.js";

const { Incident, Resource } = db;

const requiredResourcesBySeverity = {
  LOW: 1,
  MEDIUM: 2,
  HIGH: 3
};

// CREATE INCIDENT (Citizen)
export const createIncident = async (req, res) => {
  try {
    const { type, severity, latitude, longitude, wardId } = req.body;

    const incident = await Incident.create({
      type,
      severity,
      latitude,
      longitude,
      wardId
    });

    res.status(201).json({
      message: "Incident reported successfully",
      incident
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create incident",
      error: error.message
    });
  }
};

// GET INCIDENTS BY WARD (Ward Admin)
export const getIncidentsByWard = async (req, res) => {
  try {
    const { wardId } = req.params;

    const incidents = await Incident.findAll({
      where: { wardId }
    });

    res.status(200).json(incidents);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch incidents",
      error: error.message
    });
  }
};

// UPDATE INCIDENT STATUS
export const updateIncidentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const incident = await Incident.findByPk(id);
    if (!incident) {
      return res.status(404).json({ message: "Incident not found" });
    }

    // 🔴 Resource sufficiency check
    if (status === "IN_PROGRESS") {
      const required = requiredResourcesBySeverity[incident.severity];

      const resources = await Resource.findAll({
        where: { wardId: incident.wardId }
      });

      const totalAvailable = resources.reduce(
        (sum, r) => sum + r.available,
        0
      );

      if (totalAvailable < required) {
        incident.status = "ESCALATED";
        incident.escalationLevel = "CITY";
        incident.escalationReason = "Insufficient ward resources";
        await incident.save();

        return res.status(200).json({
          message: "Incident escalated automatically",
          incident
        });
      }

    }

    incident.status = status;
    await incident.save();

    res.status(200).json({
      message: "Incident status updated",
      incident
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update incident",
      error: error.message
    });
  }
};


// Get Escaleted Incidents
export const getEscalatedIncidents = async (req, res) => {
  try {
    const incidents = await Incident.findAll({
      where: { status: "ESCALATED" }
    });

    res.status(200).json(incidents);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch escalated incidents",
      error: error.message
    });
  }
};


