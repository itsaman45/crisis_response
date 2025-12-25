import express from "express";
import {
  createIncident,
  getIncidentsByWard,
  updateIncidentStatus,
  getEscalatedIncidents
} from "../controllers/incident.controller.js";

const router = express.Router();

// Citizen reports incident
router.post("/", createIncident);

// Ward admin views incidents
router.get("/ward/:wardId", getIncidentsByWard);

// Update incident status
router.patch("/:id/status", updateIncidentStatus);

// Get Escalated Incidents
router.get("/escalated", getEscalatedIncidents);

export default router;
