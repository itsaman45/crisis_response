import express from "express";
import {
  createResource,
  getResourcesByWard
} from "../controllers/resource.controller.js";

const router = express.Router();

router.post("/", createResource);
router.get("/ward/:wardId", getResourcesByWard);

export default router;
