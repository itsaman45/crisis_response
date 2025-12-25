import express from "express";
import cors from "cors";

import healthRoutes from "./routes/health.routes.js";
import incidentRoutes from "./routes/incident.routes.js";
import wardRoutes from "./routes/ward.routes.js";
import resourceRoutes from "./routes/resource.routes.js"

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/health", healthRoutes);
app.use("/api/incidents", incidentRoutes);
app.use("/api/wards", wardRoutes); // ✅ THIS WAS MISSING
app.use("/api/resources", resourceRoutes)

export default app;


