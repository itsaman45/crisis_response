import { useState } from "react";
import { createIncident } from "../services/api";

const ReportIncident = () => {
  const [type, setType] = useState("Flood");
  const [severity, setSeverity] = useState("HIGH");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [message, setMessage] = useState("");

  const submitIncident = async () => {
    if (!latitude || !longitude) {
      setMessage("Please provide location");
      return;
    }

    const data = {
      type,
      severity,
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
      wardId: 1 // hardcoded for demo
    };

    const res = await createIncident(data);
    setMessage(res.message || "Incident reported");
  };

  return (
    <div>
      <h3>🚨 Report Incident (Citizen)</h3>

      <label>Incident Type:</label><br />
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option>Flood</option>
        <option>Fire</option>
        <option>Earthquake</option>
      </select>

      <br /><br />

      <label>Severity:</label><br />
      <select value={severity} onChange={(e) => setSeverity(e.target.value)}>
        <option>LOW</option>
        <option>MEDIUM</option>
        <option>HIGH</option>
      </select>

      <br /><br />

      <label>Latitude:</label><br />
      <input
        type="number"
        value={latitude}
        onChange={(e) => setLatitude(e.target.value)}
        placeholder="e.g. 19.0759"
      />

      <br /><br />

      <label>Longitude:</label><br />
      <input
        type="number"
        value={longitude}
        onChange={(e) => setLongitude(e.target.value)}
        placeholder="e.g. 72.8777"
      />

      <br /><br />

      <button onClick={submitIncident}>Submit Incident</button>

      <br /><br />
      {message && <p><b>{message}</b></p>}
    </div>
  );
};

export default ReportIncident;
