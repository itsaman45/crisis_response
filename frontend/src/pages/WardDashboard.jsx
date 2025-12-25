import { useEffect, useState } from "react";
import {
  getWardIncidents,
  updateIncidentStatus
} from "../services/api";

const WardDashboard = () => {
  const [incidents, setIncidents] = useState([]);
  const [message, setMessage] = useState("");

  const wardId = 1; // hardcoded for demo

  const loadIncidents = async () => {
    const data = await getWardIncidents(wardId);
    setIncidents(data);
  };

  useEffect(() => {
    loadIncidents();
  }, []);

  const startHandling = async (id) => {
    const res = await updateIncidentStatus(id, "IN_PROGRESS");
    setMessage(res.message || "");
    loadIncidents();
  };

  const resolveIncident = async (id) => {
    const res = await updateIncidentStatus(id, "RESOLVED");
    setMessage(res.message || "");
    loadIncidents();
  };

  return (
  <div>
    <h3>🏘️ Ward Dashboard (Ward 1)</h3>

    {message && <p><b>{message}</b></p>}

    {Array.isArray(incidents) && incidents.length === 0 && (
      <p>No incidents for this ward</p>
    )}

    {Array.isArray(incidents) &&
      incidents.map((incident) => (
        <div className="card" key={incident.id}>
          <p><b>Type:</b> {incident.type}</p>
          <p><b>Severity:</b> {incident.severity}</p>

          <p>
            <b>Status:</b>{" "}
            {incident.status ? (
              <span
                className={`status-${incident.status
                  .toLowerCase()
                  .replace("_", "")}`}
              >
                {incident.status}
              </span>
            ) : (
              "UNKNOWN"
            )}
          </p>

          {incident.status === "NEW" && (
            <button
              className="primary"
              onClick={() => startHandling(incident.id)}
            >
              Start Handling
            </button>
          )}

          {incident.status === "IN_PROGRESS" && (
            <button
              className="primary"
              onClick={() => resolveIncident(incident.id)}
            >
              Resolve
            </button>
          )}

          {incident.status === "ESCALATED" && (
            <p className="status-escalated">
              🚨 Escalated to City Level
            </p>
          )}
        </div>
      ))}
  </div>
);
};

export default WardDashboard;
