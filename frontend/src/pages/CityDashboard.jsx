import { useEffect, useState } from "react";
import { getEscalatedIncidents } from "../services/api";

const CityDashboard = () => {
  const [incidents, setIncidents] = useState([]);

  const loadEscalated = async () => {
    const data = await getEscalatedIncidents();
    setIncidents(data);
  };

  useEffect(() => {
    loadEscalated();
  }, []);

  return (
    <div>
      <h3>🏙️ City Control Room</h3>

      {incidents.length === 0 ? (
        <p>No escalated incidents</p>
      ) : (
        incidents.map((incident) => (
          <div
            key={incident.id}
            style={{
              border: "1px solid red",
              padding: "10px",
              marginBottom: "10px"
            }}
          >
            <p><b>Type:</b> {incident.type}</p>
            <p><b>Severity:</b> {incident.severity}</p>
            <p><b>Status:</b> {incident.status}</p>
            <p>
              <b>Location:</b> {incident.latitude}, {incident.longitude}
            </p>
            <p style={{ color: "red" }}>
              <b>Escalation:</b> {incident.escalationReason}
            </p>
          </div>
        ))
      )}
    </div>
  );
};

export default CityDashboard;

