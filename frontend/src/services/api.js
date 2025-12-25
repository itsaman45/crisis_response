const API_BASE = "http://localhost:5000/api";

export const createIncident = async (data) => {
  const res = await fetch(`${API_BASE}/incidents`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const getWardIncidents = async (wardId) => {
  const res = await fetch(`${API_BASE}/incidents/ward/${wardId}`);
  return res.json();
};

export const updateIncidentStatus = async (id, status) => {
  const res = await fetch(`${API_BASE}/incidents/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status })
  });
  return res.json();
};

export const getEscalatedIncidents = async () => {
  const res = await fetch(`${API_BASE}/incidents/escalated`);
  return res.json();
};
